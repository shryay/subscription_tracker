package com.subscriptiontracker.mapper;

import com.subscriptiontracker.dto.SubscriptionResponse;
import com.subscriptiontracker.entity.Subscription;
import com.subscriptiontracker.util.CostCalculator;
import com.subscriptiontracker.util.DateCalculator;
import org.springframework.stereotype.Component;

@Component
public class SubscriptionMapper {

    public SubscriptionResponse toResponse(Subscription subscription) {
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
