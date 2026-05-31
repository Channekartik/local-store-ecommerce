package com.ecommerce.controller;

import com.ecommerce.dto.ReviewRequest;
import com.ecommerce.dto.ReviewResponse;
import com.ecommerce.entity.User;
import com.ecommerce.service.ReviewService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/reviews")
public class ReviewController {
    private final ReviewService reviewService;

    public ReviewController(ReviewService reviewService) {
        this.reviewService = reviewService;
    }

    @PostMapping
    public ReviewResponse create(@AuthenticationPrincipal User user, @Valid @RequestBody ReviewRequest request) {
        return reviewService.create(user, request);
    }

    @GetMapping("/product/{id}")
    public List<ReviewResponse> byProduct(@PathVariable Long id) {
        return reviewService.byProduct(id);
    }
}
