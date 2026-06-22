package com.subscriptiontracker.dto;

import com.subscriptiontracker.enums.BillingCycle;
import com.subscriptiontracker.enums.Category;
import com.subscriptiontracker.enums.SubscriptionStatus;
import lombok.Builder;
import lombok.Builder;
import lombok.Value;
import lombok.extern.jackson.Jacksonized;

import java.time.LocalDate;

@Value
@Builder
@Jacksonized
public class SubscriptionResponse {

    private Long id;
    private String serviceName;
    private Double cost;
    private BillingCycle billingCycle;
    private Category category;
    private LocalDate renewalDate;
    private SubscriptionStatus status;
    private Double monthlyCost;
    private Long daysRemaining;
    private boolean renewingSoon;
    private String renewalRisk;

}
