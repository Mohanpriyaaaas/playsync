package com.playsync.model;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity @Table(name="otp_participants")
@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class OtpParticipant {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @ManyToOne @JoinColumn(name="event_id",nullable=false) private OpenToPlay event;
    @ManyToOne @JoinColumn(name="user_id",nullable=false) private User user;
    private LocalDateTime joinedAt;
    @PrePersist protected void onCreate(){joinedAt=LocalDateTime.now();}
}
