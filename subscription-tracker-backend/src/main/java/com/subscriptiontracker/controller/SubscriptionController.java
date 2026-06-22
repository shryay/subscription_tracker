package com.subscriptiontracker.controller;

import com.subscriptiontracker.dto.SubscriptionRequest;
import com.subscriptiontracker.dto.SubscriptionResponse;
import com.subscriptiontracker.service.SubscriptionService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/subscriptions")
@RequiredArgsConstructor
@CrossOrigin(origins = "*") // For Vite frontend
public class SubscriptionController {

    private final SubscriptionService subscriptionService;

    @PostMapping
    public ResponseEntity<SubscriptionResponse> createSubscription(@Valid @RequestBody SubscriptionRequest request) {
        return new ResponseEntity<>(subscriptionService.createSubscription(request), HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<List<SubscriptionResponse>> getAllSubscriptions(
            @RequestParam(required = false) String sort,
            @RequestParam(required = false) String keyword) {
        return ResponseEntity.ok(subscriptionService.getAllSubscriptions(sort, keyword));
    }

    @PatchMapping("/{id}")
    public ResponseEntity<SubscriptionResponse> toggleSubscriptionStatus(@PathVariable Long id) {
        return ResponseEntity.ok(subscriptionService.toggleSubscriptionStatus(id));
    }
}
