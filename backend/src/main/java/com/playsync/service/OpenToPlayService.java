package com.playsync.service;

import com.playsync.model.*;
import com.playsync.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service @RequiredArgsConstructor
public class OpenToPlayService {
    private final OpenToPlayRepository otpRepo;
    private final OtpParticipantRepository participantRepo;
    private final UserRepository userRepo;

    public List<OpenToPlay> getAll(){return otpRepo.findByStatusNot(OpenToPlay.EventStatus.CLOSED);}
    public OpenToPlay getById(Long id){return otpRepo.findById(id).orElseThrow();}
    public OpenToPlay create(OpenToPlay event){return otpRepo.save(event);}

    @Transactional
    public OpenToPlay joinEvent(Long eventId, Long userId){
        OpenToPlay event = getById(eventId);
        if(event.getStatus()==OpenToPlay.EventStatus.FULL) throw new RuntimeException("Event is full");
        if(participantRepo.existsByEventIdAndUserId(eventId,userId)) throw new RuntimeException("Already joined");
        User user = userRepo.findById(userId).orElseThrow();
        participantRepo.save(OtpParticipant.builder().event(event).user(user).build());
        event.setCurrentPlayers(event.getCurrentPlayers()+1);
        if(event.getCurrentPlayers()>=event.getMaxPlayers()) event.setStatus(OpenToPlay.EventStatus.FULL);
        else if(event.getCurrentPlayers()>=(event.getMaxPlayers()*0.8)) event.setStatus(OpenToPlay.EventStatus.CLOSING);
        return otpRepo.save(event);
    }

    @Transactional
    public OpenToPlay leaveEvent(Long eventId, Long userId){
        OpenToPlay event = getById(eventId);
        OtpParticipant p = participantRepo.findByEventIdAndUserId(eventId,userId)
            .orElseThrow(()->new RuntimeException("Not a participant"));
        participantRepo.delete(p);
        event.setCurrentPlayers(Math.max(0,event.getCurrentPlayers()-1));
        if(event.getStatus()==OpenToPlay.EventStatus.FULL) event.setStatus(OpenToPlay.EventStatus.OPEN);
        return otpRepo.save(event);
    }

    public void closeEvent(Long eventId){
        OpenToPlay e = getById(eventId);
        e.setStatus(OpenToPlay.EventStatus.CLOSED);
        otpRepo.save(e);
    }

    public List<OtpParticipant> getParticipants(Long eventId){return participantRepo.findByEventId(eventId);}
}
