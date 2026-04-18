package com.example.demo.entity;

import com.example.demo.enums.BookingStatus;
import com.example.demo.enums.FacilityType;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "facility_bookings")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@ToString
public class FacilityBooking {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(name = "apartment_number", nullable = false)
    private String apartmentNumber;

    @Column(name = "facility_type", nullable = false)
    @Enumerated(EnumType.STRING)
    private FacilityType facilityType;

    @Column(name = "booking_date", nullable = false)
    private LocalDate bookingDate;

    @Column(name = "time_slot", nullable = false)
    private String timeSlot; // "MORNING", "AFTERNOON", "EVENING"

    @Column(name = "note")
    private String note;

    @Column(name = "status", nullable = false)
    @Enumerated(EnumType.STRING)
    private BookingStatus status;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();
}
