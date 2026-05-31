package com.ecommerce.dto;

import jakarta.validation.constraints.Positive;

public record CartItemRequest(@Positive Long productId, @Positive Integer quantity) {}

