package com.nsa.booking;

import com.nsa.booking.dto.DeskState;
import com.nsa.booking.dto.DeskStateDto;
import com.nsa.booking.dto.LayoutElementDto;
import com.nsa.booking.dto.OfficeLayoutDto;
import com.nsa.booking.dto.OfficeSummaryDto;
import com.nsa.generic.common.ApiException;
import com.nsa.generic.user.User;
import com.nsa.generic.user.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class BookingService {

    private final OfficeRepository officeRepository;
    private final DeskRepository deskRepository;
    private final OfficeLayoutElementRepository layoutElementRepository;
    private final DeskBookingRepository bookingRepository;
    private final UserRepository userRepository;

    public BookingService(OfficeRepository officeRepository,
                           DeskRepository deskRepository,
                           OfficeLayoutElementRepository layoutElementRepository,
                           DeskBookingRepository bookingRepository,
                           UserRepository userRepository) {
        this.officeRepository = officeRepository;
        this.deskRepository = deskRepository;
        this.layoutElementRepository = layoutElementRepository;
        this.bookingRepository = bookingRepository;
        this.userRepository = userRepository;
    }

    @Transactional(readOnly = true)
    public List<OfficeSummaryDto> listOffices() {
        return officeRepository.findAllByOrderBySortOrderAsc().stream()
                .map(OfficeSummaryDto::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public OfficeLayoutDto getLayout(Long userId, Long officeId, LocalDate date) {
        Office office = getOfficeOrThrow(officeId);
        return buildLayout(office, userId, date);
    }

    @Transactional
    public OfficeLayoutDto bookDesk(Long userId, Long deskId, LocalDate date, String guestName) {
        validateNotPast(date);
        Desk desk = getDeskOrThrow(deskId);
        if (desk.getPermanentOwnerName() != null) {
            throw ApiException.badRequest("This desk is permanently assigned and cannot be booked");
        }
        if (bookingRepository.findByDeskIdAndBookingDate(deskId, date).isPresent()) {
            throw ApiException.conflict("This desk is already booked on this date");
        }

        String normalizedGuest = normalizeGuestName(guestName);
        if (normalizedGuest == null) {
            bookingRepository.findByUserIdAndBookingDateAndGuestNameIsNull(userId, date).ifPresent(existing -> {
                Desk existingDesk = existing.getDesk();
                String officeName = existingDesk.getOffice().getName();
                throw ApiException.conflict(
                        "You already have a booking on this date in office "
                                + officeName
                                + " at desk "
                                + existingDesk.getCode()
                );
            });
        }

        DeskBooking booking = new DeskBooking();
        booking.setDesk(desk);
        booking.setUser(userRepository.findById(userId).orElseThrow());
        booking.setBookingDate(date);
        booking.setGuestName(normalizedGuest);
        bookingRepository.save(booking);

        return buildLayout(desk.getOffice(), userId, date);
    }

    @Transactional
    public OfficeLayoutDto cancelBooking(Long userId, Long deskId, LocalDate date) {
        Desk desk = getDeskOrThrow(deskId);
        DeskBooking booking = bookingRepository.findByDeskIdAndBookingDateAndUserId(deskId, date, userId)
                .orElseThrow(() -> ApiException.notFound("You don't have a booking for this desk on this date"));
        bookingRepository.delete(booking);

        return buildLayout(desk.getOffice(), userId, date);
    }

    private OfficeLayoutDto buildLayout(Office office, Long userId, LocalDate date) {
        List<OfficeLayoutElement> elements = layoutElementRepository.findAllByOfficeId(office.getId());
        List<Desk> desks = deskRepository.findAllByOfficeIdOrderByCodeAsc(office.getId());
        List<Long> deskIds = desks.stream().map(Desk::getId).toList();
        List<DeskBooking> bookings = deskIds.isEmpty()
                ? List.of()
                : bookingRepository.findAllByDeskIdInAndBookingDate(deskIds, date);
        Map<Long, DeskBooking> bookingByDeskId = bookings.stream()
                .collect(Collectors.toMap(b -> b.getDesk().getId(), b -> b));

        List<DeskStateDto> deskDtos = desks.stream()
                .map(desk -> toDeskStateDto(desk, bookingByDeskId.get(desk.getId()), userId))
                .toList();
        List<LayoutElementDto> elementDtos = elements.stream()
                .map(LayoutElementDto::from)
                .toList();

        return new OfficeLayoutDto(
                office.getId(),
                office.getName(),
                office.getAspectWidth(),
                office.getAspectHeight(),
                elementDtos,
                deskDtos
        );
    }

    private DeskStateDto toDeskStateDto(Desk desk, DeskBooking booking, Long userId) {
        DeskState state;
        String occupantName = null;
        String occupantStatus = null;
        String bookedByName = null;
        String guestName = null;

        if (desk.getPermanentOwnerName() != null) {
            state = DeskState.ASSIGNED;
            occupantName = desk.getPermanentOwnerName();
        } else if (booking != null) {
            User bookedBy = booking.getUser();
            bookedByName = bookedBy.getDisplayName();
            guestName = booking.getGuestName();
            if (guestName != null && !guestName.isBlank()) {
                occupantName = guestName;
            } else {
                occupantName = bookedBy.getDisplayName();
                occupantStatus = bookedBy.getStatus();
            }
            state = bookedBy.getId().equals(userId) ? DeskState.OWN : DeskState.BOOKED;
        } else {
            state = DeskState.FREE;
        }

        return new DeskStateDto(
                desk.getId(),
                desk.getCode(),
                desk.getX(),
                desk.getY(),
                desk.getWidth(),
                desk.getHeight(),
                state,
                occupantName,
                occupantStatus,
                bookedByName,
                guestName
        );
    }

    private static String normalizeGuestName(String guestName) {
        if (guestName == null) {
            return null;
        }
        String trimmed = guestName.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }

    private void validateNotPast(LocalDate date) {
        if (date.isBefore(LocalDate.now())) {
            throw ApiException.badRequest("Cannot book a desk in the past");
        }
    }

    private Office getOfficeOrThrow(Long officeId) {
        return officeRepository.findById(officeId)
                .orElseThrow(() -> ApiException.notFound("Office not found"));
    }

    private Desk getDeskOrThrow(Long deskId) {
        return deskRepository.findById(deskId)
                .orElseThrow(() -> ApiException.notFound("Desk not found"));
    }
}
