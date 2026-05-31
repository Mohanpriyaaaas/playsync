package com.playsync.controller;

import com.playsync.dto.*;
import com.playsync.model.User;
import com.playsync.repository.UserRepository;
import com.playsync.service.BookingService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController @RequestMapping("/api/bookings") @RequiredArgsConstructor
@CrossOrigin(origins="http://localhost:3000")
public class BookingController {
    private final BookingService bookingService;
    private final UserRepository userRepo;

    private Long getUserId(Authentication auth){
        return userRepo.findByEmail(auth.getName()).map(User::getId).orElseThrow();
    }

    @PostMapping
    @PreAuthorize("hasRole('PLAYER')")
    public ResponseEntity<?> createBooking(@RequestBody BookingRequest req, Authentication auth){
        try{return ResponseEntity.ok(ApiResponse.ok("Booked!",bookingService.createBooking(getUserId(auth),req.getSlotId())));}
        catch(Exception e){return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));}
    }

    @GetMapping("/my")
    @PreAuthorize("hasRole('PLAYER')")
    public ResponseEntity<?> myBookings(Authentication auth){
        return ResponseEntity.ok(ApiResponse.ok("Success",bookingService.getUserBookings(getUserId(auth))));
    }

    @GetMapping("/all")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> allBookings(){return ResponseEntity.ok(ApiResponse.ok("Success",bookingService.getAllBookings()));}

    @PutMapping("/{id}/cancel")
    @PreAuthorize("hasRole('PLAYER')")
    public ResponseEntity<?> cancel(@PathVariable Long id, Authentication auth){
        try{return ResponseEntity.ok(ApiResponse.ok("Cancelled",bookingService.cancelBooking(id,getUserId(auth))));}
        catch(Exception e){return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));}
    }

    @PutMapping("/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> updateStatus(@PathVariable Long id, @RequestParam String status){
        return ResponseEntity.ok(ApiResponse.ok("Updated",bookingService.updateStatus(id,status)));
    }
}
