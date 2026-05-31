package com.playsync.repository;
import com.playsync.model.Slot;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;

public interface SlotRepository extends JpaRepository<Slot,Long> {
    List<Slot> findByTurfIdAndDate(Long turfId, LocalDate date);
    List<Slot> findByTurfIdAndDateAndAvailableTrue(Long turfId, LocalDate date);
}
