package com.example.demo.dto;

import com.example.demo.enums.BookingStatus;
import com.example.demo.enums.FacilityType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BookingDTO {
    private Long id;
    
    private Long userId;
    
    @NotBlank(message = "Apartment number is mandatory")
    private String apartmentNumber;
    
    @NotNull(message = "Facility type is mandatory")
    private FacilityType facilityType;
    
    @NotNull(message = "Booking date is mandatory")
    private LocalDate bookingDate;
    
    @NotBlank(message = "Time slot is mandatory")
    private String timeSlot;
    
    private String note;
    
    private BookingStatus status;
    
    private LocalDateTime createdAt;
}
