package com.subscriptiontracker.service.impl;

import com.subscriptiontracker.dto.DashboardResponse;
import com.subscriptiontracker.dto.SubscriptionRequest;
import com.subscriptiontracker.dto.SubscriptionResponse;
import com.subscriptiontracker.entity.Subscription;
import com.subscriptiontracker.enums.Category;
import com.subscriptiontracker.enums.SubscriptionStatus;
import com.subscriptiontracker.exception.ResourceNotFoundException;
import com.subscriptiontracker.repository.SubscriptionRepository;
import com.subscriptiontracker.service.SubscriptionService;
import com.subscriptiontracker.util.CostCalculator;
import com.subscriptiontracker.util.DateCalculator;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class SubscriptionServiceImpl implements SubscriptionService {

    private final SubscriptionRepository subscriptionRepository;

    @Override
    public SubscriptionResponse createSubscription(SubscriptionRequest request) {
        Subscription subscription = Subscription.builder()
                .serviceName(request.getServiceName())
                .cost(request.getCost())
                .billingCycle(request.getBillingCycle())
                .category(request.getCategory())
                .renewalDate(request.getRenewalDate())
                .status(SubscriptionStatus.ACTIVE)
                .build();

        Subscription savedSubscription = subscriptionRepository.save(subscription);
        return mapToResponse(savedSubscription);
    }

    @Override
    public List<SubscriptionResponse> getAllSubscriptions(String sortBy, String keyword) {
        List<Subscription> subscriptions;
        
        if (keyword != null && !keyword.isEmpty()) {
            subscriptions = subscriptionRepository.findByServiceNameContainingIgnoreCase(keyword);
        } else if ("renewal".equalsIgnoreCase(sortBy)) {
            subscriptions = subscriptionRepository.findAll(Sort.by("renewalDate"));
        } else {
            subscriptions = subscriptionRepository.findAll();
        }

        return subscriptions.stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public SubscriptionResponse toggleSubscriptionStatus(Long id) {
        Subscription subscription = subscriptionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Subscription not found with id: " + id));

        if (subscription.getStatus() == SubscriptionStatus.ACTIVE) {
            subscription.setStatus(SubscriptionStatus.PAUSED);
        } else {
            subscription.setStatus(SubscriptionStatus.ACTIVE);
        }

        subscription.setLastStatusChangedAt(java.time.LocalDateTime.now());
        Subscription updatedSubscription = subscriptionRepository.save(subscription);
        return mapToResponse(updatedSubscription);
    }

    @Override
    public DashboardResponse getDashboardMetrics() {
        List<Subscription> subscriptions = subscriptionRepository.findAll();
        
        double totalMonthlyBurnRate = 0.0;
        long upcomingRenewalsCount = 0;
        long activeCount = 0;
        long pausedCount = 0;
        Map<String, Double> categoryBurnRate = new HashMap<>();
        List<String> insights = new ArrayList<>();

        for (Subscription sub : subscriptions) {
            if (sub.getStatus() == SubscriptionStatus.ACTIVE) {
                activeCount++;
                double monthlyCost = CostCalculator.calculateMonthlyCost(sub.getCost(), sub.getBillingCycle());
                totalMonthlyBurnRate += monthlyCost;
                
                String categoryName = sub.getCategory() != null ? sub.getCategory().name() : "OTHER";
                categoryBurnRate.put(categoryName, categoryBurnRate.getOrDefault(categoryName, 0.0) + monthlyCost);

                long daysRemaining = DateCalculator.calculateDaysRemaining(sub.getRenewalDate());
                if (DateCalculator.isRenewingSoon(daysRemaining)) {
                    upcomingRenewalsCount++;
                    insights.add(sub.getServiceName() + " renews in " + daysRemaining + " days");
                }
            } else {
                pausedCount++;
            }
        }
        
        if (!categoryBurnRate.isEmpty()) {
            Map.Entry<String, Double> maxCategory = Collections.max(categoryBurnRate.entrySet(), Map.Entry.comparingByValue());
            insights.add(maxCategory.getKey() + " subscriptions contribute most to spending");
        }
        if (upcomingRenewalsCount > 0) {
             insights.add(upcomingRenewalsCount + " renewals coming up soon");
        }

        return DashboardResponse.builder()
                .monthlyBurnRate(totalMonthlyBurnRate)
                .upcomingRenewals(upcomingRenewalsCount)
                .totalSubscriptions((long) subscriptions.size())
                .activeSubscriptions(activeCount)
                .pausedSubscriptions(pausedCount)
                .categoryBurnRate(categoryBurnRate)
                .insights(insights)
                .build();
    }
    
    @Override
    public List<SubscriptionResponse> getRenewalCalendar() {
        return subscriptionRepository.findAll(Sort.by("renewalDate")).stream()
                .filter(sub -> sub.getStatus() == SubscriptionStatus.ACTIVE)
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    private SubscriptionResponse mapToResponse(Subscription subscription) {
        Double monthlyCost = CostCalculator.calculateMonthlyCost(subscription.getCost(), subscription.getBillingCycle());
        Long daysRemaining = DateCalculator.calculateDaysRemaining(subscription.getRenewalDate());
        boolean renewingSoon = DateCalculator.isRenewingSoon(daysRemaining);
        String renewalRisk = DateCalculator.calculateRenewalRisk(daysRemaining);

        return SubscriptionResponse.builder()
                .id(subscription.getId())
                .serviceName(subscription.getServiceName())
                .cost(subscription.getCost())
                .billingCycle(subscription.getBillingCycle())
                .category(subscription.getCategory())
                .renewalDate(subscription.getRenewalDate())
                .status(subscription.getStatus())
                .monthlyCost(monthlyCost)
                .daysRemaining(daysRemaining)
                .renewingSoon(renewingSoon)
                .renewalRisk(renewalRisk)
                .build();
    }
}
