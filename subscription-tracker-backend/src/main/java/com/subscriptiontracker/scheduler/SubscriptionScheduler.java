package com.subscriptiontracker.scheduler;

import com.subscriptiontracker.entity.Subscription;
import com.subscriptiontracker.enums.SubscriptionStatus;
import com.subscriptiontracker.repository.SubscriptionRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.List;

@Component
public class SubscriptionScheduler {

    private static final Logger log = LoggerFactory.getLogger(SubscriptionScheduler.class);
    private final SubscriptionRepository repository;

    public SubscriptionScheduler(SubscriptionRepository repository) {
        this.repository = repository;
    }

    /**
     * Runs every day at midnight.
     * Finds subscriptions that are active and renewing in exactly 3 days.
     */
    @Scheduled(cron = "0 0 0 * * ?")
    public void sendRenewalReminders() {
        LocalDate targetDate = LocalDate.now().plusDays(3);
        log.info("Starting scheduled job: Checking for subscriptions renewing on {}", targetDate);

        List<Subscription> renewingSubs = repository.findByStatusAndRenewalDateBetween(
                SubscriptionStatus.ACTIVE, targetDate, targetDate
        );

        if (renewingSubs.isEmpty()) {
            log.info("No subscriptions found renewing in 3 days.");
            return;
        }

        for (Subscription sub : renewingSubs) {
            // MOCK EMAIL ALERT
            log.info("=========================================");
            log.info("MOCK EMAIL SENT: Reminder for {}", sub.getServiceName());
            log.info("Your subscription to {} is renewing on {}.", sub.getServiceName(), sub.getRenewalDate());
            log.info("Cost: {}", sub.getCost());
            log.info("=========================================");
        }
        
        log.info("Finished scheduled job. Processed {} reminders.", renewingSubs.size());
    }
}
