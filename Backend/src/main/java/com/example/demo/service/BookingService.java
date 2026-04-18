package com.example.demo.service;

import com.example.demo.dto.BookingDTO;
import com.example.demo.entity.FacilityBooking;
import com.example.demo.enums.BookingStatus;
import com.example.demo.repository.FacilityBookingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class BookingService {

    @Autowired
    private FacilityBookingRepository bookingRepository;

    public BookingDTO createBooking(BookingDTO dto) {
        // Kiểm tra xem khung giờ đó đã có người đặt chưa (chỉ đối với các tiện ích độc quyền, giả sử tất cả là độc quyền)
        boolean isConflict = bookingRepository.existsByFacilityTypeAndBookingDateAndTimeSlot(
                dto.getFacilityType(), dto.getBookingDate(), dto.getTimeSlot()
        );
        
        if (isConflict) {
            throw new RuntimeException("Tiện ích này đã có người đặt trong khung giờ này. Vui lòng chọn giờ khác.");
        }

        FacilityBooking booking = new FacilityBooking();
        booking.setUserId(dto.getUserId());
        booking.setApartmentNumber(dto.getApartmentNumber());
        booking.setFacilityType(dto.getFacilityType());
        booking.setBookingDate(dto.getBookingDate());
        booking.setTimeSlot(dto.getTimeSlot());
        booking.setNote(dto.getNote());
        booking.setStatus(BookingStatus.PENDING);
        
        FacilityBooking saved = bookingRepository.save(booking);
        return convertToDto(saved);
    }

    public List<BookingDTO> getBookingsByUserId(Long userId) {
        return bookingRepository.findByUserId(userId).stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    public List<BookingDTO> getAllBookings() {
        return bookingRepository.findAll().stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    public BookingDTO updateBookingStatus(Long id, BookingStatus status) {
        FacilityBooking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy đơn đặt chỗ"));
        
        booking.setStatus(status);
        FacilityBooking saved = bookingRepository.save(booking);
        return convertToDto(saved);
    }

    public void deleteBooking(Long id) {
        bookingRepository.deleteById(id);
    }

    private BookingDTO convertToDto(FacilityBooking booking) {
        BookingDTO dto = new BookingDTO();
        dto.setId(booking.getId());
        dto.setUserId(booking.getUserId());
        dto.setApartmentNumber(booking.getApartmentNumber());
        dto.setFacilityType(booking.getFacilityType());
        dto.setBookingDate(booking.getBookingDate());
        dto.setTimeSlot(booking.getTimeSlot());
        dto.setNote(booking.getNote());
        dto.setStatus(booking.getStatus());
        dto.setCreatedAt(booking.getCreatedAt());
        return dto;
    }
}
