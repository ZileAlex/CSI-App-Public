package com.nsa.generic.guest;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface GuestAccountRepository extends JpaRepository<GuestAccount, Long> {
    Optional<GuestAccount> findByLoginIgnoreCase(String login);

    boolean existsByLoginIgnoreCase(String login);
}
