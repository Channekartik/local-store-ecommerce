package com.ecommerce.dto;

import com.ecommerce.entity.OrderStatus;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public record OrderResponse(
        Long id,
        String orderNumber,
        BigDecimal totalAmount,
        LocalDateTime orderDate,
        OrderStatus status,
        String trackingNote,
        List<Item> items
) {
    public record Item(Long productId, String productName, Integer quantity, BigDecimal price, BigDecimal subtotal) {}
}

