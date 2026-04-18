package com.example.demo.repository;

import com.example.demo.entity.Feedback;
import com.example.demo.enums.FeedbackStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FeedbackRepository extends JpaRepository<Feedback, Long> {
    List<Feedback> findByUserId(Long userId);
    List<Feedback> findByApartmentNumber(String apartmentNumber);
    List<Feedback> findByStatus(FeedbackStatus status);
}
