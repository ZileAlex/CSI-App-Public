package com.nsa.generic.auth;

import com.nsa.generic.config.AppProperties;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.time.Instant;
import java.util.Date;
import java.util.Optional;

@Service
public class JwtService {

    private final AppProperties properties;
    private final SecretKey signingKey;

    public JwtService(AppProperties properties) {
        this.properties = properties;
        this.signingKey = Keys.hmacShaKeyFor(pad(properties.jwt().secret()).getBytes(StandardCharsets.UTF_8));
    }

    private static String pad(String secret) {
        StringBuilder sb = new StringBuilder(secret == null ? "" : secret);
        while (sb.length() < 32) {
            sb.append('0');
        }
        return sb.toString();
    }

    public String generate(Long userId, Long telegramId) {
        Instant now = Instant.now();
        Instant expiry = now.plus(Duration.ofMinutes(properties.jwt().expirationMinutes()));
        var builder = Jwts.builder()
                .subject(String.valueOf(userId))
                .issuedAt(Date.from(now))
                .expiration(Date.from(expiry));
        if (telegramId != null) {
            builder.claim("tgId", telegramId);
        }
        return builder.signWith(signingKey).compact();
    }

    public Optional<Long> parseUserId(String token) {
        try {
            Claims claims = Jwts.parser()
                    .verifyWith(signingKey)
                    .build()
                    .parseSignedClaims(token)
                    .getPayload();
            return Optional.of(Long.parseLong(claims.getSubject()));
        } catch (JwtException | IllegalArgumentException e) {
            return Optional.empty();
        }
    }
}
