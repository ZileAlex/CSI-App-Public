package com.nsa.generic.auth;

import com.nsa.generic.guest.GuestAuthService;
import com.nsa.generic.guest.dto.GuestLoginRequest;
import com.nsa.generic.guest.dto.GuestRegisterRequest;
import com.nsa.generic.telegram.TelegramAuthService;
import com.nsa.generic.telegram.TelegramUser;
import com.nsa.generic.user.User;
import com.nsa.generic.user.UserDto;
import com.nsa.generic.user.UserService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final TelegramAuthService telegramAuthService;
    private final GuestAuthService guestAuthService;
    private final UserService userService;
    private final JwtService jwtService;

    public AuthController(
            TelegramAuthService telegramAuthService,
            GuestAuthService guestAuthService,
            UserService userService,
            JwtService jwtService
    ) {
        this.telegramAuthService = telegramAuthService;
        this.guestAuthService = guestAuthService;
        this.userService = userService;
        this.jwtService = jwtService;
    }

    @PostMapping("/telegram")
    public AuthResponse loginTelegram(@Valid @RequestBody TelegramLoginRequest request) {
        TelegramUser telegramUser = telegramAuthService.validate(request.initData());
        User user = userService.upsertFromTelegram(telegramUser);
        return toResponse(user);
    }

    @PostMapping("/guest/register")
    public AuthResponse registerGuest(@Valid @RequestBody GuestRegisterRequest request) {
        return toResponse(guestAuthService.register(request));
    }

    @PostMapping("/guest/login")
    public AuthResponse loginGuest(@Valid @RequestBody GuestLoginRequest request) {
        return toResponse(guestAuthService.login(request));
    }

    private AuthResponse toResponse(User user) {
        String token = jwtService.generate(user.getId(), user.getTelegramId());
        return new AuthResponse(token, UserDto.from(user));
    }
}
