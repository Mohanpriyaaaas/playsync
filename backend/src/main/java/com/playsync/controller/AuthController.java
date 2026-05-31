package com.playsync.controller;

import com.playsync.dto.*;
import com.playsync.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController @RequestMapping("/api/auth") @RequiredArgsConstructor
@CrossOrigin(origins="http://localhost:3000")
public class AuthController {
    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest req){
        try{return ResponseEntity.ok(ApiResponse.ok("Registered successfully", authService.register(req)));}
        catch(Exception e){return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));}
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AuthRequest req){
        try{return ResponseEntity.ok(ApiResponse.ok("Login successful", authService.login(req)));}
        catch(Exception e){return ResponseEntity.status(401).body(ApiResponse.error("Invalid credentials"));}
    }
}
