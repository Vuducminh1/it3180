package com.example.demo.dto;

import com.example.demo.enums.FeedbackStatus;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class FeedbackDTO {
    private Long id;
    
    private Long userId;
    
    private String apartmentNumber;
    
    @NotBlank(message = "Title is mandatory")
    private String title;
    
    @NotBlank(message = "Content is mandatory")
    private String content;
    
    private FeedbackStatus status;
    
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
