package com.saddushan.FullStack_Backend.exception;

public class UserNotFoundException extends RuntimeException {
    public UserNotFoundException(Long id) {
        super("Could not find the user with id " + id);
    }
}
