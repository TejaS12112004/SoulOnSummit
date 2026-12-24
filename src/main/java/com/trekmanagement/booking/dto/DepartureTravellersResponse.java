package com.trekmanagement.booking.dto;

import com.trekmanagement.booking.Gender;
import lombok.Builder;
import lombok.Getter;

import java.time.Instant;
import java.time.LocalDate;
import java.util.List;

/** Everyone attending one departure. Personal data: admin use only. */
@Getter
@Builder
public class DepartureTravellersResponse {

    private final String trekTitle;
    private final LocalDate startDate;
    private final LocalDate endDate;
    private final List<Traveller> travellers;

    @Getter
    @Builder
    public static class Traveller {
        private final String fullName;
        private final String phone;
        private final String email;
        private final Integer age;
        private final Gender gender;
        private final String emergencyContactName;
        private final String emergencyContactPhone;
        /** The booking form stores the emergency contact's relationship in medicalConditions. */
        private final String emergencyContactRelation;
        private final String bookingReference;
        private final Instant bookedAt;
    }
}
