package com.ecommerce.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

public record ReviewRequest(
        @Positive Long productId,
        @Min(1) @Max(5) Integer rating,
        @NotBlank @Size(max = 600) String comment
) {}

