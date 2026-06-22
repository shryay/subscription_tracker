package com.subscriptiontracker.service;

import com.subscriptiontracker.dto.DashboardResponse;
import com.subscriptiontracker.dto.SubscriptionRequest;
import com.subscriptiontracker.dto.SubscriptionResponse;

import java.util.List;

public interface SubscriptionService {
    SubscriptionResponse createSubscription(SubscriptionRequest request);
    List<SubscriptionResponse> getAllSubscriptions(String sortBy, String keyword);
    SubscriptionResponse toggleSubscriptionStatus(Long id);
    DashboardResponse getDashboardMetrics();
    List<SubscriptionResponse> getRenewalCalendar();
}
