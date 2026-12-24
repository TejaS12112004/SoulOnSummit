package com.trekmanagement.trek;

import com.trekmanagement.common.util.DateTimeUtils;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;

/**
 * Removes departures whose last registration date has passed, then unpublishes
 * treks left with no departure people can register for.
 *
 * Runs at startup and every 10 minutes rather than once at midnight, because the
 * server may be asleep or restarting at midnight. Public pages and bookings check
 * the deadline themselves, so they never depend on this job having run.
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class RegistrationDeadlineJob {

    private final TrekDepartureRepository departureRepository;
    private final TrekRepository trekRepository;

    @Scheduled(fixedDelayString = "${app.trek.registration-check-interval:600000}")
    @Transactional
    public void closeExpiredRegistrations() {
        LocalDate today = DateTimeUtils.todayInIndia();
        int removed = departureRepository.deactivateRegistrationClosed(today);
        int unpublished = trekRepository.unpublishWithoutOpenRegistration(today);
        if (removed > 0 || unpublished > 0) {
            log.info("Registration closed: removed {} departure(s), unpublished {} trek(s)", removed, unpublished);
        }
    }
}
