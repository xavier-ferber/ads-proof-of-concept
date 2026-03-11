package com.demo.meetingroom;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/meeting-rooms")
public class MeetingRoomController {

    private final MeetingRoomRepository roomRepository;
    private final RoomBookingRepository bookingRepository;

    public MeetingRoomController(MeetingRoomRepository roomRepository,
                                  RoomBookingRepository bookingRepository) {
        this.roomRepository = roomRepository;
        this.bookingRepository = bookingRepository;
    }

    @GetMapping("/rooms")
    public List<MeetingRoom> getRooms() {
        return roomRepository.findAll();
    }

    @PostMapping("/bookings")
    public ResponseEntity<RoomBooking> createBooking(@Valid @RequestBody BookingRequest request) {
        MeetingRoom room = roomRepository.findById(request.roomId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Room not found"));

        RoomBooking booking = new RoomBooking();
        booking.setRoom(room);
        booking.setTitle(request.title());
        booking.setDate(request.date());
        booking.setStartTime(request.startTime());
        booking.setDurationMinutes(request.durationMinutes());

        return ResponseEntity.status(HttpStatus.CREATED).body(bookingRepository.save(booking));
    }
}
