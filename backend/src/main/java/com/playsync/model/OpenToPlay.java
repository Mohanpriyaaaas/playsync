package com.playsync.model;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.*;

@Entity @Table(name="open_to_play")
@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class OpenToPlay {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    private String sportType;
    @ManyToOne @JoinColumn(name="turf_id") private Turf turf;
    private LocalDate eventDate;
    private LocalTime startTime;
    private LocalTime endTime;
    private Integer maxPlayers;
    private Integer currentPlayers=0;
    @Column(length=500) private String description;
    @Enumerated(EnumType.STRING) private EventStatus status=EventStatus.OPEN;
    @OneToMany(mappedBy="event",cascade=CascadeType.ALL,fetch=FetchType.LAZY)
    @Builder.Default private List<OtpParticipant> participants=new ArrayList<>();
    public enum EventStatus{OPEN,CLOSING,FULL,CLOSED}
}
