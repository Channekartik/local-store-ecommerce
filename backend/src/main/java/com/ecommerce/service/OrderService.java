package com.ecommerce.service;

import com.ecommerce.dto.OrderResponse;
import com.ecommerce.entity.*;
import com.ecommerce.exception.BadRequestException;
import com.ecommerce.exception.ResourceNotFoundException;
import com.ecommerce.repository.OrderRepository;
import com.ecommerce.repository.ProductRepository;
import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class OrderService {
    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final CartService cartService;

    public OrderService(OrderRepository orderRepository, ProductRepository productRepository, CartService cartService) {
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
        this.cartService = cartService;
    }

    @Transactional
    public OrderResponse placeOrder(User user) {
        Cart cart = cartService.getOrCreateCart(user);
        if (cart.getItems().isEmpty()) {
            throw new BadRequestException("Cart is empty");
        }
        Order order = new Order();
        order.setUser(user);
        order.setOrderNumber("ORD-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        BigDecimal total = BigDecimal.ZERO;
        for (CartItem cartItem : cart.getItems()) {
            Product product = cartItem.getProduct();
            if (cartItem.getQuantity() > product.getStockQuantity()) {
                throw new BadRequestException("Insufficient stock for " + product.getName());
            }
            product.setStockQuantity(product.getStockQuantity() - cartItem.getQuantity());
            OrderItem item = new OrderItem();
            item.setOrder(order);
            item.setProduct(product);
            item.setQuantity(cartItem.getQuantity());
            item.setPrice(product.getPrice());
            item.setSubtotal(product.getPrice().multiply(BigDecimal.valueOf(cartItem.getQuantity())));
            order.getItems().add(item);
            total = total.add(item.getSubtotal());
            productRepository.save(product);
        }
        order.setTotalAmount(total);
        Order saved = orderRepository.save(order);
        cartService.clear(cart);
        return toResponse(saved);
    }

    public List<OrderResponse> listForUser(User user) {
        if (user.getRole() == Role.ADMIN) {
            return orderRepository.findAll().stream().map(this::toResponse).toList();
        }
        return orderRepository.findByUserOrderByOrderDateDesc(user).stream().map(this::toResponse).toList();
    }

    public OrderResponse getOrder(User user, Long id) {
        Order order = user.getRole() == Role.ADMIN
                ? orderRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Order not found"))
                : orderRepository.findByIdAndUser(id, user).orElseThrow(() -> new ResourceNotFoundException("Order not found"));
        return toResponse(order);
    }

    @Transactional
    public OrderResponse updateStatus(Long id, OrderStatus status, String note) {
        Order order = orderRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Order not found"));
        order.setStatus(status);
        order.setTrackingNote(note);
        return toResponse(orderRepository.save(order));
    }

    private OrderResponse toResponse(Order order) {
        return new OrderResponse(order.getId(), order.getOrderNumber(), order.getTotalAmount(), order.getOrderDate(),
                order.getStatus(), order.getTrackingNote(), order.getItems().stream()
                .map(i -> new OrderResponse.Item(i.getProduct().getId(), i.getProduct().getName(), i.getQuantity(), i.getPrice(), i.getSubtotal()))
                .toList());
    }
}

