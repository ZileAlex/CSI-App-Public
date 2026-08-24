package com.nsa.generic.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

import java.util.List;

@ConfigurationProperties(prefix = "app")
public record AppProperties(
        Cors cors,
        Jwt jwt,
        Telegram telegram,
        Room room
) {
    public record Cors(List<String> allowedOrigins) {
    }

    public record Jwt(String secret, long expirationMinutes) {
    }

    public record Telegram(String botToken, long authDateMaxAgeSeconds, boolean skipValidation) {
    }

    public record Room(long emptyTtlMinutes, int codeLength) {
    }
}
