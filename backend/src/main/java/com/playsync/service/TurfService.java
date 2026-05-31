package com.playsync.service;

import com.playsync.model.Turf;
import com.playsync.repository.TurfRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service @RequiredArgsConstructor
public class TurfService {
    private final TurfRepository turfRepo;

    public List<Turf> getAllActive(){return turfRepo.findByActiveTrue();}
    public Turf getById(Long id){return turfRepo.findById(id).orElseThrow(()->new RuntimeException("Turf not found"));}
    public Turf save(Turf turf){return turfRepo.save(turf);}
    public Turf update(Long id, Turf turf){
        Turf existing=getById(id);
        existing.setName(turf.getName()); existing.setLocation(turf.getLocation());
        existing.setSportType(turf.getSportType()); existing.setPrice(turf.getPrice());
        existing.setDescription(turf.getDescription()); existing.setImageUrl(turf.getImageUrl());
        return turfRepo.save(existing);
    }
    public void delete(Long id){Turf t=getById(id);t.setActive(false);turfRepo.save(t);}
    public List<Turf> search(String q){return turfRepo.findByNameContainingIgnoreCaseOrLocationContainingIgnoreCase(q,q);}
}
