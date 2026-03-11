package com.demo.expensereport;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/expense-reports")
public class ExpenseReportController {

    private final ExpenseReportRepository repository;

    public ExpenseReportController(ExpenseReportRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<ExpenseReport> findAll() {
        return repository.findAll();
    }

    @PostMapping
    public ResponseEntity<ExpenseReport> create(@Valid @RequestBody ExpenseReport report) {
        return ResponseEntity.status(HttpStatus.CREATED).body(repository.save(report));
    }
}
