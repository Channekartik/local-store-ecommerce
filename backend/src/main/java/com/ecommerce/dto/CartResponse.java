package com.ecommerce.dto;

import java.math.BigDecimal;
import java.util.List;

public record CartResponse(Long cartId, Long userId, List<Item> items, BigDecimal total) {
    public record Item(Long productId, String name, String imageUrl, BigDecimal price, Integer quantity, BigDecimal subtotal) {}
}

