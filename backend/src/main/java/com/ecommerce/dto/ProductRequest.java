package com.ecommerce.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;

public record ProductRequest(
        @NotBlank @Size(max = 160) String name,
        @NotBlank String description,
        @NotBlank @Size(max = 80) String category,
        @Positive BigDecimal price,
        @PositiveOrZero Integer stockQuantity,
        @Size(max = 500) String imageUrl
) {}

