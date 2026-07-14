package com.healthai.controller;

import com.healthai.dto.AuthResponse;
import com.healthai.dto.LoginRequest;
import com.healthai.dto.RegisterRequest;
import com.healthai.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin("*")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/register")
    public AuthResponse register(
            @RequestBody RegisterRequest request) {

        return new AuthResponse(
                authService.register(request));
    }

    @PostMapping("/login")
    public AuthResponse login(
            @RequestBody LoginRequest request) {

        return new AuthResponse(
                authService.login(request));
    }
}