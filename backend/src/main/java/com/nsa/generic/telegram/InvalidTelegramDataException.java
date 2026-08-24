package com.nsa.generic.telegram;

public class InvalidTelegramDataException extends RuntimeException {

    public InvalidTelegramDataException(String message) {
        super(message);
    }
}
