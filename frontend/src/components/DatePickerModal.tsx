import { Modal } from './Modal';
import { WEEKDAY_LABELS, toDateKey, type CalendarWeek } from '../utils/bookingDates';
import './DatePickerModal.css';

interface DatePickerModalProps {
  open: boolean;
  onClose: () => void;
  monthLabel: string;
  weeks: CalendarWeek[];
  selectedKey: string;
  todayKey: string;
  monthBoundaryKeys: Set<string>;
  onSelect: (date: Date) => void;
}

export function DatePickerModal({
  open,
  onClose,
  monthLabel,
  weeks,
  selectedKey,
  todayKey,
  monthBoundaryKeys,
  onSelect,
}: DatePickerModalProps) {
  return (
    <Modal title="Select date" open={open} onClose={onClose}>
      <div className="date-picker__month">{monthLabel}</div>
      <div className="date-picker__grid">
        {WEEKDAY_LABELS.map((label) => (
          <div key={label} className="date-picker__weekday">
            {label}
          </div>
        ))}
        {weeks.map((week, weekIdx) =>
          week.days.map((date, dayIdx) => {
            if (!date) {
              return <div key={`${weekIdx}-${dayIdx}`} className="date-picker__cell" />;
            }
            const key = toDateKey(date);
            const isSelected = key === selectedKey;
            const isToday = key === todayKey;
            const isMonthStart = monthBoundaryKeys.has(key);
            return (
              <button
                key={`${weekIdx}-${dayIdx}`}
                type="button"
                className={`date-picker__cell date-picker__day ${isSelected ? 'date-picker__day--selected' : ''} ${
                  isToday ? 'date-picker__day--today' : ''
                }`}
                onClick={() => onSelect(date)}
              >
                <span className="date-picker__day-number">{date.getDate()}</span>
                {isMonthStart && (
                  <span className="date-picker__day-month">
                    {date.toLocaleDateString('en-US', { month: 'short' })}
                  </span>
                )}
              </button>
            );
          })
        )}
      </div>
    </Modal>
  );
}
