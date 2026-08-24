package com.nsa.generic.telegram;

public record TelegramUser(
        long id,
        String firstName,
        String lastName,
        String username
) {
    public String displayName() {
        String full = ((firstName == null ? "" : firstName) + " " + (lastName == null ? "" : lastName)).trim();
        if (!full.isEmpty()) {
            return full;
        }
        return username != null ? username : ("user" + id);
    }
}
