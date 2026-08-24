import { apiClient } from './client';
import type { OfficeLayoutDto, OfficeSummaryDto } from './types';

export async function fetchOffices(): Promise<OfficeSummaryDto[]> {
  const { data } = await apiClient.get<OfficeSummaryDto[]>('/booking/offices');
  return data;
}

export async function fetchOfficeLayout(officeId: number, date: string): Promise<OfficeLayoutDto> {
  const { data } = await apiClient.get<OfficeLayoutDto>(`/booking/offices/${officeId}`, {
    params: { date },
  });
  return data;
}

export async function bookDesk(
  deskId: number,
  date: string,
  guestName?: string | null
): Promise<OfficeLayoutDto> {
  const { data } = await apiClient.post<OfficeLayoutDto>(`/booking/desks/${deskId}/bookings`, {
    date,
    guestName: guestName?.trim() || null,
  });
  return data;
}

export async function cancelDeskBooking(deskId: number, date: string): Promise<OfficeLayoutDto> {
  const { data } = await apiClient.delete<OfficeLayoutDto>(`/booking/desks/${deskId}/bookings`, {
    params: { date },
  });
  return data;
}
