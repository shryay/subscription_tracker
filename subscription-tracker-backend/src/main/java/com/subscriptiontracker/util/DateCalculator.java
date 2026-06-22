package com.subscriptiontracker.util;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;

public class DateCalculator {

    public static Long calculateDaysRemaining(LocalDate renewalDate) {
        if (renewalDate == null) return 0L;
        LocalDate today = LocalDate.now();
        if (renewalDate.isBefore(today)) {
            return 0L; // Overdue
        }
        return ChronoUnit.DAYS.between(today, renewalDate);
    }

    public static boolean isRenewingSoon(Long daysRemaining) {
        return daysRemaining != null && daysRemaining <= 7;
    }
    
    public static String calculateRenewalRisk(Long daysRemaining) {
        if (daysRemaining == null) return "SAFE";
        if (daysRemaining <= 3) return "CRITICAL";
        if (daysRemaining <= 7) return "WARNING";
        return "SAFE";
    }
}
