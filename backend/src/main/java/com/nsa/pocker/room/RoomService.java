package com.nsa.pocker.room;

import com.nsa.pocker.catalog.*;
import com.nsa.generic.common.ApiException;
import com.nsa.pocker.room.dto.*;
import com.nsa.generic.user.User;
import com.nsa.generic.user.UserRepository;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class RoomService {

    private final RoomRepository roomRepository;
    private final RoomParticipantRepository participantRepository;
    private final VoteRepository voteRepository;
    private final CardSetRepository cardSetRepository;
    private final CardValueRepository cardValueRepository;
    private final RoleRepository roleRepository;
    private final UserRepository userRepository;
    private final RoomCodeGenerator codeGenerator;
    private final PasswordEncoder passwordEncoder;
    private final SimpMessagingTemplate messagingTemplate;

    public RoomService(RoomRepository roomRepository,
                        RoomParticipantRepository participantRepository,
                        VoteRepository voteRepository,
                        CardSetRepository cardSetRepository,
                        CardValueRepository cardValueRepository,
                        RoleRepository roleRepository,
                        UserRepository userRepository,
                        RoomCodeGenerator codeGenerator,
                        PasswordEncoder passwordEncoder,
                        SimpMessagingTemplate messagingTemplate) {
        this.roomRepository = roomRepository;
        this.participantRepository = participantRepository;
        this.voteRepository = voteRepository;
        this.cardSetRepository = cardSetRepository;
        this.cardValueRepository = cardValueRepository;
        this.roleRepository = roleRepository;
        this.userRepository = userRepository;
        this.codeGenerator = codeGenerator;
        this.passwordEncoder = passwordEncoder;
        this.messagingTemplate = messagingTemplate;
    }

    @Transactional
    public RoomStateDto createRoom(Long userId, CreateRoomRequest request) {
        CardSet cardSet = cardSetRepository.findById(request.cardSetId())
                .orElseThrow(() -> ApiException.badRequest("Unknown card set"));
        Set<Role> allowedRoles = new HashSet<>(roleRepository.findAllById(request.allowedRoleIds()));
        if (allowedRoles.size() != request.allowedRoleIds().size()) {
            throw ApiException.badRequest("Unknown role in allowedRoleIds");
        }
        Role creatorRole = allowedRoles.stream()
                .filter(r -> r.getId().equals(request.creatorRoleId()))
                .findFirst()
                .orElseThrow(() -> ApiException.badRequest("creatorRoleId must be one of allowedRoleIds"));

        Room room = new Room();
        room.setName(request.name());
        room.setCode(codeGenerator.generateUnique());
        room.setPasswordHash(passwordEncoder.encode(request.password()));
        room.setCreatorUserId(userId);
        room.setCardSet(cardSet);
        room.setAllowedRoles(allowedRoles);
        room = roomRepository.save(room);

        RoomParticipant participant = new RoomParticipant();
        participant.setRoom(room);
        participant.setUser(userRepository.findById(userId).orElseThrow());
        participant.setRole(creatorRole);
        participantRepository.save(participant);

        return buildState(room);
    }

    @Transactional(readOnly = true)
    public List<RoomSummaryDto> listRooms(Long userId) {
        return roomRepository.findAllByOrderByCreatedAtDesc().stream()
                .map(room -> {
                    List<RoomParticipant> participants = participantRepository.findAllByRoomId(room.getId());
                    boolean isMember = participants.stream().anyMatch(p -> p.getUser().getId().equals(userId));
                    return RoomSummaryDto.of(room, participants.size(), isMember);
                })
                .toList();
    }

    @Transactional(readOnly = true)
    public RoomSummaryDto lookupByCode(Long userId, String code) {
        Room room = roomRepository.findByCode(code.trim().toUpperCase())
                .orElseThrow(() -> ApiException.notFound("Room not found"));
        List<RoomParticipant> participants = participantRepository.findAllByRoomId(room.getId());
        boolean isMember = participants.stream().anyMatch(p -> p.getUser().getId().equals(userId));
        return RoomSummaryDto.of(room, participants.size(), isMember);
    }

    @Transactional
    public RoomStateDto join(Long userId, Long roomId, JoinRoomRequest request) {
        Room room = getRoomOrThrow(roomId);
        Optional<RoomParticipant> existing = participantRepository.findByRoomIdAndUserId(roomId, userId);

        RoomParticipant participant;
        if (existing.isPresent()) {
            participant = existing.get();
            participant.setConnected(true);
        } else {
            if (request.password() == null || !passwordEncoder.matches(request.password(), room.getPasswordHash())) {
                throw ApiException.unauthorized("Wrong password");
            }
            if (request.roleId() == null) {
                throw ApiException.badRequest("roleId is required");
            }
            Role role = room.getAllowedRoles().stream()
                    .filter(r -> r.getId().equals(request.roleId()))
                    .findFirst()
                    .orElseThrow(() -> ApiException.badRequest("roleId is not allowed in this room"));
            participant = new RoomParticipant();
            participant.setRoom(room);
            participant.setUser(userRepository.findById(userId).orElseThrow());
            participant.setRole(role);
        }
        participantRepository.save(participant);

        refreshEmptySince(room);
        RoomStateDto state = buildState(room);
        broadcast(room.getId(), state);
        return state;
    }

    @Transactional
    public void leave(Long userId, Long roomId) {
        Room room = getRoomOrThrow(roomId);
        participantRepository.findByRoomIdAndUserId(roomId, userId)
                .ifPresent(participantRepository::delete);
        refreshEmptySince(room);
        broadcast(room.getId(), buildState(room));
    }

    @Transactional
    public void removeOnDisconnect(Long participantId) {
        participantRepository.findById(participantId).ifPresent(participant -> {
            Room room = participant.getRoom();
            participantRepository.delete(participant);
            refreshEmptySince(room);
            broadcast(room.getId(), buildState(room));
        });
    }

    @Transactional
    public RoomStateDto vote(Long userId, Long roomId, VoteRequest request) {
        Room room = getRoomOrThrow(roomId);
        if (room.isRevealed()) {
            throw ApiException.badRequest("Round already revealed, wait for a new round");
        }
        RoomParticipant participant = getParticipantOrThrow(room, userId);
        CardValue cardValue = cardValueRepository.findById(request.cardValueId())
                .orElseThrow(() -> ApiException.badRequest("Unknown card value"));
        if (!cardValue.getCardSet().getId().equals(room.getCardSet().getId())) {
            throw ApiException.badRequest("Card value does not belong to this room's card set");
        }

        Vote vote = voteRepository.findByParticipantIdAndRoundNumber(participant.getId(), room.getCurrentRound())
                .orElseGet(Vote::new);
        vote.setParticipant(participant);
        vote.setCardValue(cardValue);
        vote.setRoundNumber(room.getCurrentRound());
        voteRepository.save(vote);

        RoomStateDto state = buildState(room);
        broadcast(room.getId(), state);
        return state;
    }

    @Transactional
    public RoomStateDto reveal(Long userId, Long roomId) {
        Room room = getRoomOrThrow(roomId);
        requireCreator(room, userId);
        room.setRevealed(true);
        roomRepository.save(room);

        RoomStateDto state = buildState(room);
        broadcast(room.getId(), state);
        return state;
    }

    @Transactional
    public RoomStateDto newRound(Long userId, Long roomId) {
        Room room = getRoomOrThrow(roomId);
        requireCreator(room, userId);
        room.setCurrentRound(room.getCurrentRound() + 1);
        room.setRevealed(false);
        roomRepository.save(room);

        RoomStateDto state = buildState(room);
        broadcast(room.getId(), state);
        return state;
    }

    @Transactional(readOnly = true)
    public RoomStateDto getState(Long roomId) {
        return buildState(getRoomOrThrow(roomId));
    }

    private Room getRoomOrThrow(Long roomId) {
        return roomRepository.findById(roomId).orElseThrow(() -> ApiException.notFound("Room not found"));
    }

    private RoomParticipant getParticipantOrThrow(Room room, Long userId) {
        return participantRepository.findByRoomIdAndUserId(room.getId(), userId)
                .orElseThrow(() -> ApiException.forbidden("You are not a participant of this room"));
    }

    private void requireCreator(Room room, Long userId) {
        if (!room.getCreatorUserId().equals(userId)) {
            throw ApiException.forbidden("Only the room creator can do this");
        }
    }

    private void refreshEmptySince(Room room) {
        long connected = participantRepository.countByRoomIdAndConnectedTrue(room.getId());
        if (connected == 0) {
            if (room.getEmptySince() == null) {
                room.setEmptySince(Instant.now());
            }
        } else {
            room.setEmptySince(null);
        }
        roomRepository.save(room);
    }

    private void broadcast(Long roomId, RoomStateDto state) {
        messagingTemplate.convertAndSend("/topic/rooms/" + roomId, state);
    }

    private RoomStateDto buildState(Room room) {
        List<RoomParticipant> participants = participantRepository.findAllByRoomIdOrderByJoinedAtAsc(room.getId());
        int round = room.getCurrentRound();
        List<Vote> votes = voteRepository.findAllByRoomIdAndRound(room.getId(), round);
        Map<Long, Vote> voteByParticipant = votes.stream()
                .collect(Collectors.toMap(v -> v.getParticipant().getId(), v -> v));

        List<ParticipantDto> participantDtos = new ArrayList<>();
        for (RoomParticipant p : participants) {
            User user = p.getUser();
            Vote vote = voteByParticipant.get(p.getId());
            VoteStatus status;
            String revealedValue = null;
            Double revealedWeight = null;
            if (vote == null) {
                status = VoteStatus.NONE;
            } else if (room.isRevealed()) {
                status = VoteStatus.REVEALED;
                revealedValue = vote.getCardValue().getValue();
                revealedWeight = vote.getCardValue().getNumericWeight();
            } else {
                status = VoteStatus.VOTED;
            }
            participantDtos.add(new ParticipantDto(
                    p.getId(),
                    user.getId(),
                    user.getDisplayName(),
                    user.getStatus(),
                    p.getRole().getId(),
                    p.getRole().getName(),
                    p.isConnected(),
                    room.getCreatorUserId().equals(user.getId()),
                    status,
                    revealedValue,
                    revealedWeight
            ));
        }

        CardSetDto cardSetDto = CardSetDto.from(room.getCardSet());
        List<RoleDto> allowedRoleDtos = room.getAllowedRoles().stream()
                .sorted(Comparator.comparing(Role::getSortOrder))
                .map(RoleDto::from)
                .toList();

        return new RoomStateDto(
                room.getId(),
                room.getName(),
                room.getCode(),
                room.getCreatorUserId(),
                round,
                room.isRevealed(),
                cardSetDto,
                allowedRoleDtos,
                participantDtos
        );
    }
}
