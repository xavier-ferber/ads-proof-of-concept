package com.demo.leaverequest;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/leave-requests")
public class LeaveRequestController {

    private final LeaveRequestRepository repository;

    public LeaveRequestController(LeaveRequestRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<LeaveRequest> findAll() {
        return repository.findAll();
    }

    @PostMapping
    public ResponseEntity<LeaveRequest> create(@Valid @RequestBody LeaveRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(repository.save(request));
    }
}
