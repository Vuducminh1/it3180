package com.example.demo.repository;

import com.example.demo.entity.FacilityBooking;
import com.example.demo.enums.FacilityType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface FacilityBookingRepository extends JpaRepository<FacilityBooking, Long> {
    List<FacilityBooking> findByUserId(Long userId);
    List<FacilityBooking> findByApartmentNumber(String apartmentNumber);
    boolean existsByFacilityTypeAndBookingDateAndTimeSlot(FacilityType facilityType, LocalDate bookingDate, String timeSlot);
}
