package com.subscriptiontracker.repository;

import com.subscriptiontracker.entity.Subscription;
import com.subscriptiontracker.enums.SubscriptionStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;

public interface SubscriptionRepository
        extends JpaRepository<Subscription, Long> {
        
    List<Subscription> findByServiceNameContainingIgnoreCase(String keyword);
    
    List<Subscription> findByStatusAndRenewalDateBetween(SubscriptionStatus status, LocalDate startDate, LocalDate endDate);
    
}
