package com.nsa.generic.guest;

import com.nsa.generic.common.ApiException;
import com.nsa.generic.guest.dto.GuestLoginRequest;
import com.nsa.generic.guest.dto.GuestRegisterRequest;
import com.nsa.generic.user.User;
import com.nsa.generic.user.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class GuestAuthService {

    private final GuestAccountRepository guestAccountRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public GuestAuthService(
            GuestAccountRepository guestAccountRepository,
            UserRepository userRepository,
            PasswordEncoder passwordEncoder
    ) {
        this.guestAccountRepository = guestAccountRepository;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public User register(GuestRegisterRequest request) {
        String login = normalizeLogin(request.login());
        if (guestAccountRepository.existsByLoginIgnoreCase(login)) {
            throw ApiException.conflict("Login already taken");
        }

        GuestAccount account = guestAccountRepository.save(
                new GuestAccount(login, passwordEncoder.encode(request.password()))
        );
        User user = new User();
        user.setDisplayName(request.displayName().trim());
        user.setGuestAccount(account);
        return userRepository.save(user);
    }

    @Transactional(readOnly = true)
    public User login(GuestLoginRequest request) {
        String login = normalizeLogin(request.login());
        GuestAccount account = guestAccountRepository.findByLoginIgnoreCase(login)
                .orElseThrow(() -> ApiException.unauthorized("Wrong login or password"));

        if (!passwordEncoder.matches(request.password(), account.getPasswordHash())) {
            throw ApiException.unauthorized("Wrong login or password");
        }

        return userRepository.findByGuestAccountId(account.getId())
                .orElseThrow(() -> ApiException.unauthorized("Wrong login or password"));
    }

    private static String normalizeLogin(String login) {
        return login.trim().toLowerCase();
    }
}
