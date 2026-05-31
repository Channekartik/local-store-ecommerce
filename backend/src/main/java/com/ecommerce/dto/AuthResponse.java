package com.ecommerce.dto;

import com.ecommerce.entity.Role;

public record AuthResponse(String token, Long userId, String username, String email, Role role) {}

