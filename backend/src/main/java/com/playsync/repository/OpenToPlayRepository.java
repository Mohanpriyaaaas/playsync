package com.playsync.repository;
import com.playsync.model.OpenToPlay;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface OpenToPlayRepository extends JpaRepository<OpenToPlay,Long> {
    List<OpenToPlay> findBySportType(String sportType);
    List<OpenToPlay> findByStatusNot(OpenToPlay.EventStatus status);
}
