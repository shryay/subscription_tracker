package com.subscriptiontracker.util;

import com.subscriptiontracker.enums.BillingCycle;

public class CostCalculator {

    public static Double calculateMonthlyCost(Double cost, BillingCycle billingCycle) {
        if (cost == null) return 0.0;
        if (billingCycle == BillingCycle.YEARLY) {
            return cost / 12.0;
        }
        return cost;
    }
}
