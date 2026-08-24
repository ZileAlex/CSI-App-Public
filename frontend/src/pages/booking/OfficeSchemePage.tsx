import { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { keepPreviousData, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { ScreenHeader } from '../../components/ScreenHeader';
import { Divider } from '../../components/Divider';
import { Loading } from '../../components/Loading';
import { OfficeCanvas } from '../../components/OfficeCanvas';
import { DeskInfoModal } from '../../components/DeskInfoModal';
import { DatePickerModal } from '../../components/DatePickerModal';
import { BookForSomeoneModal } from '../../components/BookForSomeoneModal';
import { AlertModal } from '../../components/AlertModal';
import { Icon } from '../../components/Icon';
import { bookDesk, cancelDeskBooking, fetchOfficeLayout } from '../../api/bookingApi';
import type { DeskStateDto } from '../../api/types';
import {
  buildAvailableDates,
  buildCalendarWeeks,
  formatDateTrigger,
  formatMonthLabel,
  getMonthBoundaryKeys,
  toDateKey,
} from '../../utils/bookingDates';

function extractApiMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError(error)) {
    const message = error.response?.data?.message;
    if (typeof message === 'string' && message.trim()) {
      return message;
    }
  }
  return fallback;
}

export function OfficeSchemePage() {
  const { officeId: officeIdParam } = useParams();
  const officeId = officeIdParam ? Number(officeIdParam) : null;
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const availableDates = useMemo(() => buildAvailableDates(), []);
  const calendarWeeks = useMemo(() => buildCalendarWeeks(availableDates), [availableDates]);
  const monthLabel = useMemo(() => formatMonthLabel(availableDates), [availableDates]);
  const monthBoundaryKeys = useMemo(() => getMonthBoundaryKeys(availableDates), [availableDates]);
  const todayKey = useMemo(() => toDateKey(new Date()), []);

  const [selectedDate, setSelectedDate] = useState(availableDates[0]);
  const [datePickerOpen, setDatePickerOpen] = useState(false);
  const [selectedDeskId, setSelectedDeskId] = useState<number | null>(null);
  const [infoDesk, setInfoDesk] = useState<DeskStateDto | null>(null);
  const [bookForSomeoneOpen, setBookForSomeoneOpen] = useState(false);
  const [alertMessage, setAlertMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const selectedDateKey = toDateKey(selectedDate);
  const layoutQueryKey = ['office-layout', officeId, selectedDateKey];
  const { data: layout, isLoading } = useQuery({
    queryKey: layoutQueryKey,
    queryFn: () => fetchOfficeLayout(officeId!, selectedDateKey),
    enabled: !!officeId,
    placeholderData: keepPreviousData,
  });

  function handleSelectDate(date: Date) {
    setSelectedDate(date);
    setSelectedDeskId(null);
    setDatePickerOpen(false);
  }

  function handleDeskClick(desk: DeskStateDto) {
    if (desk.state === 'FREE') {
      setSelectedDeskId((current) => (current === desk.id ? null : desk.id));
    } else {
      setInfoDesk(desk);
    }
  }

  async function submitBooking(guestName?: string) {
    if (!selectedDeskId) {
      return;
    }
    setSubmitting(true);
    try {
      await bookDesk(selectedDeskId, selectedDateKey, guestName);
      setSelectedDeskId(null);
      setBookForSomeoneOpen(false);
      await queryClient.invalidateQueries({ queryKey: layoutQueryKey });
    } catch (error) {
      setBookForSomeoneOpen(false);
      setAlertMessage(extractApiMessage(error, 'Could not book this desk'));
    } finally {
      setSubmitting(false);
    }
  }

  async function handleConfirm() {
    await submitBooking();
  }

  async function handleBookForSomeone(guestName: string) {
    await submitBooking(guestName);
  }

  async function handleCancelBooking() {
    if (!infoDesk) {
      return;
    }
    setSubmitting(true);
    try {
      await cancelDeskBooking(infoDesk.id, selectedDateKey);
      setInfoDesk(null);
      await queryClient.invalidateQueries({ queryKey: layoutQueryKey });
    } catch (error) {
      setAlertMessage(extractApiMessage(error, 'Could not cancel this booking'));
    } finally {
      setSubmitting(false);
    }
  }

  if (!officeId) {
    return <Loading />;
  }

  return (
    <div className="screen">
      <ScreenHeader
        title={layout?.name ?? 'Office'}
        right={
          <button className="icon-button" onClick={() => navigate('/booking')} aria-label="Back">
            <Icon name="back" />
          </button>
        }
      />
      <Divider />
      <div className="screen__body" style={{ padding: '0 16px' }}>
        <button type="button" className="date-trigger" onClick={() => setDatePickerOpen(true)}>
          {formatDateTrigger(selectedDate)}
        </button>

        {!layout || isLoading ? (
          <div className="loading-center" style={{ height: 200 }}>
            <span className="text-muted">loading…</span>
          </div>
        ) : (
          <div className="office-canvas-scroll">
            <OfficeCanvas
              aspectWidth={layout.aspectWidth}
              aspectHeight={layout.aspectHeight}
              elements={layout.elements}
              desks={layout.desks}
              selectedDeskId={selectedDeskId}
              onDeskClick={handleDeskClick}
            />
          </div>
        )}
      </div>
      <Divider />
      <div className="screen__footer">
        <button className="primary-button" onClick={handleConfirm} disabled={!selectedDeskId || submitting}>
          Confirm booking
        </button>
        <button
          className="primary-button"
          onClick={() => setBookForSomeoneOpen(true)}
          disabled={!selectedDeskId || submitting}
        >
          Book for someone
        </button>
      </div>

      <DeskInfoModal
        desk={infoDesk}
        onClose={() => setInfoDesk(null)}
        onCancelBooking={handleCancelBooking}
        cancelling={submitting}
      />

      <BookForSomeoneModal
        open={bookForSomeoneOpen}
        onClose={() => setBookForSomeoneOpen(false)}
        onConfirm={handleBookForSomeone}
        submitting={submitting}
      />

      <AlertModal
        open={!!alertMessage}
        title="Cannot book"
        message={alertMessage ?? ''}
        onClose={() => setAlertMessage(null)}
      />

      <DatePickerModal
        open={datePickerOpen}
        onClose={() => setDatePickerOpen(false)}
        monthLabel={monthLabel}
        weeks={calendarWeeks}
        selectedKey={selectedDateKey}
        todayKey={todayKey}
        monthBoundaryKeys={monthBoundaryKeys}
        onSelect={handleSelectDate}
      />
    </div>
  );
}
