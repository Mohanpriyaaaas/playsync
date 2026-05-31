package com.playsync.controller;

import com.playsync.dto.ApiResponse;
import com.playsync.model.Turf;
import com.playsync.service.TurfService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController @RequestMapping("/api/turfs") @RequiredArgsConstructor
@CrossOrigin(origins="http://localhost:3000")
public class TurfController {
    private final TurfService turfService;

    @GetMapping("/all")
    public ResponseEntity<?> getAll(){return ResponseEntity.ok(ApiResponse.ok("Success",turfService.getAllActive()));}

    @GetMapping("/{id}")
    public ResponseEntity<?> getById(@PathVariable Long id){
        try{return ResponseEntity.ok(ApiResponse.ok("Success",turfService.getById(id)));}
        catch(Exception e){return ResponseEntity.notFound().build();}
    }

    @GetMapping("/search")
    public ResponseEntity<?> search(@RequestParam String q){return ResponseEntity.ok(ApiResponse.ok("Success",turfService.search(q)));}

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> create(@RequestBody Turf turf){return ResponseEntity.ok(ApiResponse.ok("Turf created",turfService.save(turf)));}

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> update(@PathVariable Long id, @RequestBody Turf turf){
        try{return ResponseEntity.ok(ApiResponse.ok("Updated",turfService.update(id,turf)));}
        catch(Exception e){return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));}
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> delete(@PathVariable Long id){
        turfService.delete(id);
        return ResponseEntity.ok(ApiResponse.ok("Deleted",null));
    }
}
