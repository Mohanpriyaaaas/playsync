package com.playsync.controller;

import com.playsync.dto.ApiResponse;
import com.playsync.model.*;
import com.playsync.repository.UserRepository;
import com.playsync.service.OpenToPlayService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController @RequestMapping("/api/otp") @RequiredArgsConstructor
@CrossOrigin(origins="http://localhost:3000")
public class OpenToPlayController {
    private final OpenToPlayService otpService;
    private final UserRepository userRepo;

    private Long getUserId(Authentication auth){
        return userRepo.findByEmail(auth.getName()).map(User::getId).orElseThrow();
    }

    @GetMapping("/all")
    public ResponseEntity<?> getAll(){return ResponseEntity.ok(ApiResponse.ok("Success",otpService.getAll()));}

    @GetMapping("/{id}")
    public ResponseEntity<?> getById(@PathVariable Long id){return ResponseEntity.ok(ApiResponse.ok("Success",otpService.getById(id)));}

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> create(@RequestBody OpenToPlay event){return ResponseEntity.ok(ApiResponse.ok("Created",otpService.create(event)));}

    @PostMapping("/{id}/join")
    @PreAuthorize("hasRole('PLAYER')")
    public ResponseEntity<?> join(@PathVariable Long id, Authentication auth){
        try{return ResponseEntity.ok(ApiResponse.ok("Joined!",otpService.joinEvent(id,getUserId(auth))));}
        catch(Exception e){return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));}
    }

    @PostMapping("/{id}/leave")
    @PreAuthorize("hasRole('PLAYER')")
    public ResponseEntity<?> leave(@PathVariable Long id, Authentication auth){
        try{return ResponseEntity.ok(ApiResponse.ok("Left session",otpService.leaveEvent(id,getUserId(auth))));}
        catch(Exception e){return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));}
    }

    @PutMapping("/{id}/close")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> close(@PathVariable Long id){otpService.closeEvent(id);return ResponseEntity.ok(ApiResponse.ok("Closed",null));}

    @GetMapping("/{id}/participants")
    public ResponseEntity<?> participants(@PathVariable Long id){return ResponseEntity.ok(ApiResponse.ok("Success",otpService.getParticipants(id)));}
}
