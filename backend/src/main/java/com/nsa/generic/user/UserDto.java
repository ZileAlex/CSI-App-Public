package com.nsa.generic.user;

public record UserDto(
        Long id,
        String displayName,
        String status,
        boolean guest
) {
    public static UserDto from(User user) {
        return new UserDto(user.getId(), user.getDisplayName(), user.getStatus(), user.isGuest());
    }
}
