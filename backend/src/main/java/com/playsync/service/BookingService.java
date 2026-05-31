package com.playsync.service;

import com.playsync.model.*;
import com.playsync.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service @RequiredArgsConstructor
public class BookingService {
    private final BookingRepository bookingRepo;
    private final SlotRepository slotRepo;
    private final UserRepository userRepo;

    @Transactional
    public Booking createBooking(Long userId, Long slotId){
        Slot slot = slotRepo.findById(slotId).orElseThrow(()->new RuntimeException("Slot not found"));
        if(!slot.getAvailable()) throw new RuntimeException("Slot already booked");
        if(bookingRepo.existsBySlotIdAndStatusNot(slotId, Booking.BookingStatus.CANCELLED))
            throw new RuntimeException("Slot already booked");
        User user = userRepo.findById(userId).orElseThrow();
        slot.setAvailable(false);
        slotRepo.save(slot);
        return bookingRepo.save(Booking.builder()
            .user(user).slot(slot)
            .status(Booking.BookingStatus.PENDING)
            .totalAmount(slot.getTurf().getPrice())
            .build());
    }

    public List<Booking> getUserBookings(Long userId){return bookingRepo.findByUserId(userId);}
    public List<Booking> getAllBookings(){return bookingRepo.findAll();}

    @Transactional
    public Booking cancelBooking(Long bookingId, Long userId){
        Booking b = bookingRepo.findById(bookingId).orElseThrow();
        if(!b.getUser().getId().equals(userId)) throw new RuntimeException("Unauthorized");
        b.setStatus(Booking.BookingStatus.CANCELLED);
        b.getSlot().setAvailable(true);
        slotRepo.save(b.getSlot());
        return bookingRepo.save(b);
    }

    public Booking updateStatus(Long bookingId, String status){
        Booking b = bookingRepo.findById(bookingId).orElseThrow();
        b.setStatus(Booking.BookingStatus.valueOf(status.toUpperCase()));
        return bookingRepo.save(b);
    }
}
