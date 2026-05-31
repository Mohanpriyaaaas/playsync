package com.playsync.service;

import com.playsync.dto.*;
import com.playsync.model.User;
import com.playsync.repository.UserRepository;
import com.playsync.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service @RequiredArgsConstructor
public class AuthService {
    private final UserRepository userRepo;
    private final PasswordEncoder encoder;
    private final JwtUtil jwtUtil;
    private final AuthenticationManager authManager;

    public AuthResponse register(RegisterRequest req){
        if(userRepo.existsByEmail(req.getEmail()))
            throw new RuntimeException("Email already registered");
        User user = User.builder()
            .name(req.getName()).email(req.getEmail())
            .password(encoder.encode(req.getPassword()))
            .phone(req.getPhone())
            .role(User.Role.valueOf(req.getRole().toUpperCase()))
            .preferredSport(req.getPreferredSport())
            .skillLevel(req.getSkillLevel()!=null?User.SkillLevel.valueOf(req.getSkillLevel().toUpperCase()):User.SkillLevel.BEGINNER)
            .build();
        userRepo.save(user);
        String token = jwtUtil.generateToken(user.getEmail(), user.getRole().name());
        return new AuthResponse(token, user.getRole().name(), user.getName(), user.getEmail(), user.getId());
    }

    public AuthResponse login(AuthRequest req){
        authManager.authenticate(new UsernamePasswordAuthenticationToken(req.getEmail(), req.getPassword()));
        User user = userRepo.findByEmail(req.getEmail()).orElseThrow();
        if(!user.getRole().name().equals(req.getRole().toUpperCase()))
            throw new RuntimeException("Invalid role for this account");
        String token = jwtUtil.generateToken(user.getEmail(), user.getRole().name());
        return new AuthResponse(token, user.getRole().name(), user.getName(), user.getEmail(), user.getId());
    }
}
