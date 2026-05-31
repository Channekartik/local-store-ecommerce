package com.ecommerce.dto;

import com.ecommerce.entity.OrderStatus;
import jakarta.validation.constraints.NotBlank;

public record OrderStatusRequest(OrderStatus status, @NotBlank String trackingNote) {}

