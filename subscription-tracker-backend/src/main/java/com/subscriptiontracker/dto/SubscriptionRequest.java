package com.subscriptiontracker.dto;

import com.subscriptiontracker.enums.BillingCycle;
import com.subscriptiontracker.enums.Category;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Builder;
import lombok.Value;
import lombok.extern.jackson.Jacksonized;

import java.time.LocalDate;

@Value
@Builder
@Jacksonized
public class SubscriptionRequest {

    @NotBlank
    private String serviceName;

    @NotNull
    private Double cost;

    @NotNull
    private BillingCycle billingCycle;
    
    @NotNull
    private Category category;

    @NotNull
    private LocalDate renewalDate;

}
