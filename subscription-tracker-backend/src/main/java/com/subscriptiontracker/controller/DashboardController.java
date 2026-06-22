package com.subscriptiontracker.controller;

import com.subscriptiontracker.dto.DashboardResponse;
import com.subscriptiontracker.dto.SubscriptionResponse;
import com.subscriptiontracker.service.SubscriptionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class DashboardController {

    private final SubscriptionService subscriptionService;

    @GetMapping
    public ResponseEntity<DashboardResponse> getDashboardMetrics() {
        return ResponseEntity.ok(subscriptionService.getDashboardMetrics());
    }

    @GetMapping("/calendar")
    public ResponseEntity<List<SubscriptionResponse>> getRenewalCalendar() {
        return ResponseEntity.ok(subscriptionService.getRenewalCalendar());
    }
}
