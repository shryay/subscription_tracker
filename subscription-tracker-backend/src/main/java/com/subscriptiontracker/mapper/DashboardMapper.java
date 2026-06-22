package com.subscriptiontracker.mapper;

import com.subscriptiontracker.dto.DashboardResponse;
import com.subscriptiontracker.entity.Subscription;
import com.subscriptiontracker.enums.SubscriptionStatus;
import com.subscriptiontracker.util.CostCalculator;
import com.subscriptiontracker.util.DateCalculator;
import org.springframework.stereotype.Component;

import java.time.YearMonth;
import java.time.format.DateTimeFormatter;
import java.util.*;

@Component
public class DashboardMapper {

    public DashboardResponse toResponse(List<Subscription> subscriptions) {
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

        Map<String, Double> monthlyProjection = new LinkedHashMap<>();
        if (totalMonthlyBurnRate > 0) {
            YearMonth currentMonth = YearMonth.now();
            DateTimeFormatter formatter = DateTimeFormatter.ofPattern("MMM yy");
            double cumulativeSpend = 0.0;
            for (int i = 0; i < 12; i++) {
                cumulativeSpend += totalMonthlyBurnRate;
                monthlyProjection.put(currentMonth.plusMonths(i).format(formatter), cumulativeSpend);
            }
        }

        return DashboardResponse.builder()
                .monthlyBurnRate(totalMonthlyBurnRate)
                .upcomingRenewals(upcomingRenewalsCount)
                .totalSubscriptions((long) subscriptions.size())
                .activeSubscriptions(activeCount)
                .pausedSubscriptions(pausedCount)
                .categoryBurnRate(categoryBurnRate)
                .monthlyProjection(monthlyProjection)
                .insights(insights)
                .build();
    }
}
