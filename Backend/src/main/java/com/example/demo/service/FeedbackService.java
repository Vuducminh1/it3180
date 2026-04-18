package com.example.demo.service;

import com.example.demo.dto.FeedbackDTO;
import com.example.demo.entity.Feedback;
import com.example.demo.enums.FeedbackStatus;
import com.example.demo.repository.FeedbackRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class FeedbackService {

    @Autowired
    private FeedbackRepository feedbackRepository;

    public FeedbackDTO createFeedback(FeedbackDTO dto) {
        Feedback feedback = new Feedback();
        feedback.setUserId(dto.getUserId());
        feedback.setApartmentNumber(dto.getApartmentNumber());
        feedback.setTitle(dto.getTitle());
        feedback.setContent(dto.getContent());
        feedback.setStatus(FeedbackStatus.PENDING);
        
        Feedback saved = feedbackRepository.save(feedback);
        return convertToDto(saved);
    }

    public List<FeedbackDTO> getFeedbacksByUserId(Long userId) {
        return feedbackRepository.findByUserId(userId).stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    public List<FeedbackDTO> getAllFeedbacks() {
        return feedbackRepository.findAll().stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    public FeedbackDTO updateFeedbackStatus(Long id, FeedbackStatus status) {
        Feedback feedback = feedbackRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Feedback not found"));
        
        feedback.setStatus(status);
        Feedback saved = feedbackRepository.save(feedback);
        return convertToDto(saved);
    }

    public void deleteFeedback(Long id) {
        feedbackRepository.deleteById(id);
    }

    private FeedbackDTO convertToDto(Feedback feedback) {
        FeedbackDTO dto = new FeedbackDTO();
        dto.setId(feedback.getId());
        dto.setUserId(feedback.getUserId());
        dto.setApartmentNumber(feedback.getApartmentNumber());
        dto.setTitle(feedback.getTitle());
        dto.setContent(feedback.getContent());
        dto.setStatus(feedback.getStatus());
        dto.setCreatedAt(feedback.getCreatedAt());
        dto.setUpdatedAt(feedback.getUpdatedAt());
        return dto;
    }
}
