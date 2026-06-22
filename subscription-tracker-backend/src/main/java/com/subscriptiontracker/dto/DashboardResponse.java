package com.subscriptiontracker.dto;

import lombok.Builder;
import lombok.Data;
import java.util.List;
import java.util.Map;

@Data
@Builder
public class DashboardResponse {

    private Double monthlyBurnRate;
    private Long upcomingRenewals;
    private Long totalSubscriptions;
    private Long activeSubscriptions;
    private Long pausedSubscriptions;
    private Map<String, Double> categoryBurnRate;
    private List<String> insights;

}
