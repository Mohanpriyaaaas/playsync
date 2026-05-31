package com.playsync.model;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity @Table(name="users")
@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class User {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false) private String name;
    @Column(nullable=false,unique=true) private String email;
    @Column(nullable=false) private String password;
    @Enumerated(EnumType.STRING) private Role role;
    private String phone;
    @Enumerated(EnumType.STRING) private SkillLevel skillLevel;
    private String preferredSport;
    @Column(updatable=false) private LocalDateTime createdAt;
    @PrePersist protected void onCreate(){createdAt=LocalDateTime.now();}
    public enum Role{PLAYER,ADMIN}
    public enum SkillLevel{BEGINNER,INTERMEDIATE,ADVANCED}
}
