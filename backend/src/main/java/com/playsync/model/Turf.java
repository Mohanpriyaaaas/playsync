package com.playsync.model;
import jakarta.persistence.*;
import lombok.*;

@Entity @Table(name="turfs")
@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Turf {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false) private String name;
    private String location;
    private String sportType;
    private Double price;
    @Column(length=1000) private String description;
    private String imageUrl;
    private Integer totalSlotsPerDay;
    private Boolean active=true;
}
