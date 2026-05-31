package com.playsync.model;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.time.LocalTime;

@Entity @Table(name="slots")
@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Slot {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @ManyToOne @JoinColumn(name="turf_id",nullable=false) private Turf turf;
    private LocalDate date;
    private LocalTime startTime;
    private LocalTime endTime;
    private Boolean available=true;
}
