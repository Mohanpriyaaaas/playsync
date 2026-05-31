package com.playsync.repository;
import com.playsync.model.Turf;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TurfRepository extends JpaRepository<Turf,Long> {
    List<Turf> findBySportTypeAndActiveTrue(String sportType);
    List<Turf> findByActiveTrue();
    List<Turf> findByNameContainingIgnoreCaseOrLocationContainingIgnoreCase(String name,String location);
}
