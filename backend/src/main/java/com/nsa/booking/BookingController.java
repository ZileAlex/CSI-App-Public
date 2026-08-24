package com.nsa.booking;

import com.nsa.generic.auth.AuthenticatedUser;
import com.nsa.booking.dto.BookDeskRequest;
import com.nsa.booking.dto.OfficeLayoutDto;
import com.nsa.booking.dto.OfficeSummaryDto;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/booking")
public class BookingController {

    private final BookingService bookingService;

    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    @GetMapping("/offices")
    public List<OfficeSummaryDto> listOffices() {
        return bookingService.listOffices();
    }

    @GetMapping("/offices/{officeId}")
    public OfficeLayoutDto getLayout(@AuthenticationPrincipal AuthenticatedUser principal,
                                      @PathVariable Long officeId,
                                      @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        return bookingService.getLayout(principal.userId(), officeId, date);
    }

    @PostMapping("/desks/{deskId}/bookings")
    public OfficeLayoutDto book(@AuthenticationPrincipal AuthenticatedUser principal,
                                 @PathVariable Long deskId,
                                 @Valid @RequestBody BookDeskRequest request) {
        return bookingService.bookDesk(principal.userId(), deskId, request.date(), request.guestName());
    }

    @DeleteMapping("/desks/{deskId}/bookings")
    public OfficeLayoutDto cancel(@AuthenticationPrincipal AuthenticatedUser principal,
                                   @PathVariable Long deskId,
                                   @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        return bookingService.cancelBooking(principal.userId(), deskId, date);
    }
}
