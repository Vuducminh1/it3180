package com.example.demo.dto;

import com.example.demo.enums.VehicleStatus;
import com.example.demo.enums.VehicleType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class VehicleDTO {
    private Long id;
    
    private Long userId;
    
    @NotBlank(message = "Apartment number is mandatory")
    private String apartmentNumber;
    
    @NotBlank(message = "License plate is mandatory")
    private String licensePlate;
    
    @NotBlank(message = "Vehicle name is mandatory")
    private String vehicleName;
    
    private String color;
    
    @NotNull(message = "Vehicle type is mandatory")
    private VehicleType vehicleType;
    
    private VehicleStatus status;
    
    private LocalDateTime createdAt;
}
