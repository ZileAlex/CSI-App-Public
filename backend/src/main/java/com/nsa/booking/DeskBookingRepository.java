package com.nsa.booking;

import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface DeskBookingRepository extends JpaRepository<DeskBooking, Long> {

    List<DeskBooking> findAllByDeskIdInAndBookingDate(List<Long> deskIds, LocalDate bookingDate);

    Optional<DeskBooking> findByDeskIdAndBookingDate(Long deskId, LocalDate bookingDate);

    Optional<DeskBooking> findByUserIdAndBookingDateAndGuestNameIsNull(Long userId, LocalDate bookingDate);

    Optional<DeskBooking> findByDeskIdAndBookingDateAndUserId(Long deskId, LocalDate bookingDate, Long userId);
}
