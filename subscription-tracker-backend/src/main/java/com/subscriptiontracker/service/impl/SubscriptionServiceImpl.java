package com.subscriptiontracker.service.impl;

import com.subscriptiontracker.dto.DashboardResponse;
import com.subscriptiontracker.dto.SubscriptionRequest;
import com.subscriptiontracker.dto.SubscriptionResponse;
import com.subscriptiontracker.entity.Subscription;
import com.subscriptiontracker.enums.SubscriptionStatus;
import com.subscriptiontracker.exception.ResourceNotFoundException;
import com.subscriptiontracker.mapper.DashboardMapper;
import com.subscriptiontracker.mapper.SubscriptionMapper;
import com.subscriptiontracker.repository.SubscriptionRepository;
import com.subscriptiontracker.service.SubscriptionService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class SubscriptionServiceImpl implements SubscriptionService {

    private final SubscriptionRepository subscriptionRepository;
    private final SubscriptionMapper subscriptionMapper;
    private final DashboardMapper dashboardMapper;

    @Override
    @CacheEvict(value = "metrics", allEntries = true)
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
        return subscriptionMapper.toResponse(savedSubscription);
    }

    @Override
    public List<SubscriptionResponse> getAllSubscriptions(String sortBy, String keyword) {
        List<Subscription> subscriptions;
        
        if (keyword != null && !keyword.isEmpty()) {
            subscriptions = subscriptionRepository.findByServiceNameContainingIgnoreCase(keyword);
        } else if ("renewal".equalsIgnoreCase(sortBy)) {
            // BOUNDED QUERY: limit to 100 results instead of unbounded findAll()
            subscriptions = subscriptionRepository.findAll(PageRequest.of(0, 100, Sort.by("renewalDate"))).getContent();
        } else {
            // BOUNDED QUERY: limit to 100 results
            subscriptions = subscriptionRepository.findAll(PageRequest.of(0, 100)).getContent();
        }

        return subscriptions.stream()
                .map(subscriptionMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    @CacheEvict(value = "metrics", allEntries = true)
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
        return subscriptionMapper.toResponse(updatedSubscription);
    }

    @Override
    @Cacheable("metrics")
    public DashboardResponse getDashboardMetrics() {
        // BOUNDED QUERY for metrics
        List<Subscription> subscriptions = subscriptionRepository.findAll(PageRequest.of(0, 1000)).getContent();
        return dashboardMapper.toResponse(subscriptions);
    }
    
    @Override
    public List<SubscriptionResponse> getRenewalCalendar() {
        return subscriptionRepository.findAll(PageRequest.of(0, 100, Sort.by("renewalDate"))).getContent()
                .stream()
                .filter(sub -> sub.getStatus() == SubscriptionStatus.ACTIVE)
                .map(subscriptionMapper::toResponse)
                .collect(Collectors.toList());
    }
}
