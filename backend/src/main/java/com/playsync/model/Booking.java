package com.playsync.model;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity @Table(name="bookings")
@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Booking {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @ManyToOne @JoinColumn(name="user_id",nullable=false) private User user;
    @ManyToOne @JoinColumn(name="slot_id",nullable=false) private Slot slot;
    private LocalDateTime bookingDate;
    @Enumerated(EnumType.STRING) private BookingStatus status;
    private Double totalAmount;
    @PrePersist protected void onCreate(){bookingDate=LocalDateTime.now();}
    public enum BookingStatus{PENDING,CONFIRMED,CANCELLED}
}
