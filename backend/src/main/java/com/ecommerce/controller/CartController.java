package com.ecommerce.controller;

import com.ecommerce.dto.CartItemRequest;
import com.ecommerce.dto.CartResponse;
import com.ecommerce.entity.User;
import com.ecommerce.service.CartService;
import jakarta.validation.Valid;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
public class CartController {
    private final CartService cartService;

    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    @GetMapping
    public CartResponse get(@AuthenticationPrincipal User user) {
        return cartService.getCart(user);
    }

    @PostMapping("/add")
    public CartResponse add(@AuthenticationPrincipal User user, @Valid @RequestBody CartItemRequest request) {
        return cartService.add(user, request);
    }

    @PutMapping("/update")
    public CartResponse update(@AuthenticationPrincipal User user, @Valid @RequestBody CartItemRequest request) {
        return cartService.update(user, request);
    }

    @DeleteMapping("/remove")
    public CartResponse remove(@AuthenticationPrincipal User user, @RequestParam Long productId) {
        return cartService.remove(user, productId);
    }
}

