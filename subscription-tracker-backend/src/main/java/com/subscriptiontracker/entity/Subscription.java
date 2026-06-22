package com.subscriptiontracker.entity;

import com.subscriptiontracker.enums.BillingCycle;
import com.subscriptiontracker.enums.Category;
import com.subscriptiontracker.enums.SubscriptionStatus;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "subscriptions", indexes = {
        @Index(name = "idx_status", columnList = "status"),
        @Index(name = "idx_renewal_date", columnList = "renewalDate")
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Subscription {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String serviceName;

    private Double cost;

    @Enumerated(EnumType.STRING)
    private BillingCycle billingCycle;
    
    @Enumerated(EnumType.STRING)
    private Category category;

    private LocalDate renewalDate;

    @Enumerated(EnumType.STRING)
    private SubscriptionStatus status;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;
    
    private LocalDateTime lastStatusChangedAt;

    @PrePersist
    public void prePersist() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
        lastStatusChangedAt = LocalDateTime.now();

        if(status == null) {
            status = SubscriptionStatus.ACTIVE;
        }
    }

    @PreUpdate
    public void preUpdate() {
        updatedAt = LocalDateTime.now();
    }

}
