package com.demo.meetingroom;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;
import java.time.LocalTime;

public record BookingRequest(
        @NotNull Long roomId,
        @NotBlank String title,
        @NotNull LocalDate date,
        @NotNull LocalTime startTime,
        @Min(15) int durationMinutes
) {}
