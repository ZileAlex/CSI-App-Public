package com.nsa.generic.telegram;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.nsa.generic.config.AppProperties;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.HexFormat;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.TreeMap;

@Service
@Slf4j
public class TelegramAuthService {

    private static final String HMAC_SHA256 = "HmacSHA256";
    private static final ObjectMapper OBJECT_MAPPER = new ObjectMapper();

    private final AppProperties properties;

    public TelegramAuthService(AppProperties properties) {
        this.properties = properties;
    }

    public TelegramUser validate(String initData) {
        if (initData == null || initData.isBlank()) {
            throw new InvalidTelegramDataException("initData is missing");
        }

        Map<String, String> params = parse(initData);
        String receivedHash = params.remove("hash");
        if (receivedHash == null) {
            throw new InvalidTelegramDataException("initData has no hash");
        }

        if (!properties.telegram().skipValidation()) {
            String botToken = properties.telegram().botToken();
            if (botToken == null || botToken.isBlank()) {
                throw new InvalidTelegramDataException("Server is missing TELEGRAM_BOT_TOKEN");
            }
            String computedHash = computeHash(params, botToken);
            if (!computedHash.equalsIgnoreCase(receivedHash)) {
                throw new InvalidTelegramDataException("initData signature mismatch");
            }
        } else {
            log.warn("Telegram initData signature check is DISABLED (TELEGRAM_SKIP_VALIDATION=true)");
        }

        checkAuthDate(params.get("auth_date"));

        return parseUser(params.get("user"));
    }

    private Map<String, String> parse(String initData) {
        Map<String, String> result = new LinkedHashMap<>();
        for (String pair : initData.split("&")) {
            if (pair.isBlank()) {
                continue;
            }
            int idx = pair.indexOf('=');
            String key = idx >= 0 ? pair.substring(0, idx) : pair;
            String value = idx >= 0 ? pair.substring(idx + 1) : "";
            result.put(URLDecoder.decode(key, StandardCharsets.UTF_8), URLDecoder.decode(value, StandardCharsets.UTF_8));
        }
        return result;
    }

    private String computeHash(Map<String, String> params, String botToken) {
        TreeMap<String, String> sorted = new TreeMap<>(params);
        StringBuilder dataCheckString = new StringBuilder();
        sorted.forEach((key, value) -> {
            if (!dataCheckString.isEmpty()) {
                dataCheckString.append('\n');
            }
            dataCheckString.append(key).append('=').append(value);
        });

        byte[] secretKey = hmac("WebAppData".getBytes(StandardCharsets.UTF_8), botToken.getBytes(StandardCharsets.UTF_8));
        byte[] hash = hmac(secretKey, dataCheckString.toString().getBytes(StandardCharsets.UTF_8));
        return HexFormat.of().formatHex(hash);
    }

    private byte[] hmac(byte[] key, byte[] message) {
        try {
            Mac mac = Mac.getInstance(HMAC_SHA256);
            mac.init(new SecretKeySpec(key, HMAC_SHA256));
            return mac.doFinal(message);
        } catch (Exception e) {
            throw new IllegalStateException("Unable to compute HMAC", e);
        }
    }

    private void checkAuthDate(String authDateRaw) {
        long maxAge = properties.telegram().authDateMaxAgeSeconds();
        if (authDateRaw == null || maxAge <= 0) {
            return;
        }
        try {
            long authDate = Long.parseLong(authDateRaw);
            long age = Instant.now().getEpochSecond() - authDate;
            if (age > maxAge) {
                throw new InvalidTelegramDataException("initData is too old");
            }
        } catch (NumberFormatException e) {
            throw new InvalidTelegramDataException("initData has an invalid auth_date");
        }
    }

    private TelegramUser parseUser(String userJson) {
        if (userJson == null || userJson.isBlank()) {
            throw new InvalidTelegramDataException("initData has no user field");
        }
        try {
            JsonNode node = OBJECT_MAPPER.readTree(userJson);
            return new TelegramUser(
                    node.path("id").asLong(),
                    node.path("first_name").asText(null),
                    node.path("last_name").asText(null),
                    node.path("username").asText(null)
            );
        } catch (Exception e) {
            throw new InvalidTelegramDataException("initData has a malformed user field");
        }
    }
}
