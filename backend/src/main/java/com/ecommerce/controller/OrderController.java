package com.ecommerce.controller;

import com.ecommerce.dto.OrderResponse;
import com.ecommerce.dto.OrderStatusRequest;
import com.ecommerce.entity.User;
import com.ecommerce.service.OrderService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/orders")
public class OrderController {
    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping
    public OrderResponse place(@AuthenticationPrincipal User user) {
        return orderService.placeOrder(user);
    }

    @GetMapping
    public List<OrderResponse> list(@AuthenticationPrincipal User user) {
        return orderService.listForUser(user);
    }

    @GetMapping("/{id}")
    public OrderResponse detail(@AuthenticationPrincipal User user, @PathVariable Long id) {
        return orderService.getOrder(user, id);
    }

    @PutMapping("/{id}/status")
    public OrderResponse status(@PathVariable Long id, @Valid @RequestBody OrderStatusRequest request) {
        return orderService.updateStatus(id, request.status(), request.trackingNote());
    }
}

