package com.nsa.pocker.room;

import com.nsa.generic.config.AppProperties;
import org.springframework.stereotype.Component;

import java.security.SecureRandom;

@Component
public class RoomCodeGenerator {

    private static final String ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    private static final SecureRandom RANDOM = new SecureRandom();

    private final AppProperties properties;
    private final RoomRepository roomRepository;

    public RoomCodeGenerator(AppProperties properties, RoomRepository roomRepository) {
        this.properties = properties;
        this.roomRepository = roomRepository;
    }

    public String generateUnique() {
        String code;
        do {
            code = generate(properties.room().codeLength());
        } while (roomRepository.existsByCode(code));
        return code;
    }

    private String generate(int length) {
        StringBuilder sb = new StringBuilder(length);
        for (int i = 0; i < length; i++) {
            sb.append(ALPHABET.charAt(RANDOM.nextInt(ALPHABET.length())));
        }
        return sb.toString();
    }
}
