package com.subscriptiontracker.dto;

import lombok.Builder;
import lombok.Value;
import lombok.extern.jackson.Jacksonized;
import java.util.List;
import java.util.Map;

@Value
@Builder
@Jacksonized
public class DashboardResponse {

    private Double monthlyBurnRate;
    private Long upcomingRenewals;
    private Long totalSubscriptions;
    private Long activeSubscriptions;
    private Long pausedSubscriptions;
    private Map<String, Double> categoryBurnRate;
    private Map<String, Double> monthlyProjection;
    private List<String> insights;

}
