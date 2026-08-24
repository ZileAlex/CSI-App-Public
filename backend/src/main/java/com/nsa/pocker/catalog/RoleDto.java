package com.nsa.pocker.catalog;

public record RoleDto(Long id, String name) {
    public static RoleDto from(Role role) {
        return new RoleDto(role.getId(), role.getName());
    }
}
