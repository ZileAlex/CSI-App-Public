package com.nsa.generic.user;

import com.nsa.generic.telegram.TelegramUser;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Transactional
    public User upsertFromTelegram(TelegramUser telegramUser) {
        return userRepository.findByTelegramId(telegramUser.id())
                .orElseGet(() -> userRepository.save(new User(telegramUser.id(), telegramUser.displayName())));
    }

    public User getById(Long userId) {
        return userRepository.findById(userId)
                .orElseThrow(() -> new IllegalStateException("User not found: " + userId));
    }

    @Transactional
    public User updateProfile(Long userId, String displayName, String status) {
        User user = getById(userId);
        user.setDisplayName(displayName);
        user.setStatus(status);
        return userRepository.save(user);
    }
}
