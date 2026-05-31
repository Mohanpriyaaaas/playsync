package com.playsync.repository;
import com.playsync.model.OtpParticipant;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface OtpParticipantRepository extends JpaRepository<OtpParticipant,Long> {
    List<OtpParticipant> findByEventId(Long eventId);
    List<OtpParticipant> findByUserId(Long userId);
    Optional<OtpParticipant> findByEventIdAndUserId(Long eventId, Long userId);
    boolean existsByEventIdAndUserId(Long eventId, Long userId);
}
