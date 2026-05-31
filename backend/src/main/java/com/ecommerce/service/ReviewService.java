package com.ecommerce.service;

import com.ecommerce.dto.ReviewRequest;
import com.ecommerce.dto.ReviewResponse;
import com.ecommerce.entity.Product;
import com.ecommerce.entity.Review;
import com.ecommerce.entity.User;
import com.ecommerce.repository.ReviewRepository;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ReviewService {
    private final ReviewRepository reviewRepository;
    private final ProductService productService;

    public ReviewService(ReviewRepository reviewRepository, ProductService productService) {
        this.reviewRepository = reviewRepository;
        this.productService = productService;
    }

    @Transactional
    public ReviewResponse create(User user, ReviewRequest request) {
        Product product = productService.getProduct(request.productId());
        Review review = reviewRepository.findByUserAndProduct(user, product).orElseGet(Review::new);
        review.setUser(user);
        review.setProduct(product);
        review.setRating(request.rating());
        review.setComment(request.comment());
        return toResponse(reviewRepository.save(review));
    }

    public List<ReviewResponse> byProduct(Long productId) {
        Product product = productService.getProduct(productId);
        return reviewRepository.findByProductOrderByCreatedAtDesc(product).stream().map(this::toResponse).toList();
    }

    private ReviewResponse toResponse(Review review) {
        return new ReviewResponse(review.getId(), review.getProduct().getId(), review.getUser().getUsername(),
                review.getRating(), review.getComment(), review.getCreatedAt());
    }
}
