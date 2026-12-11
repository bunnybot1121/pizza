import type { DaySchedule } from '@/config/types';

export function formatMinutes(totalMinutes: number): string {
  const normalized = ((totalMinutes % 1440) + 1440) % 1440;
  const hour24 = Math.floor(normalized / 60);
  const minute = normalized % 60;
  const hour12 = hour24 % 12 || 12;
  const meridiem = hour24 >= 12 ? 'pm' : 'am';
  return minute > 0
    ? `${hour12}:${String(minute).padStart(2, '0')} ${meridiem}`
    : `${hour12} ${meridiem}`;
}

export interface LiveOpenStatus {
  isOpen: boolean;
  label: string;
  todayIndex: number;
}

/**
 * Evaluates current open/closed status in the configured timezone,
 * including support for closing times after midnight (close > 1440).
 * Monday = 0 ... Sunday = 6.
 */
export function getLiveCafeStatus(
  weeklyHours: DaySchedule[],
  timezone: string,
  referenceDate: Date = new Date()
): LiveOpenStatus {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: timezone,
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
  });

  const parts = formatter.formatToParts(referenceDate);
  const weekdayMap: Record<string, number> = {
    Mon: 0,
    Tue: 1,
    Wed: 2,
    Thu: 3,
    Fri: 4,
    Sat: 5,
    Sun: 6,
  };

  const weekdayPart = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const hourPart = Number(parts.find((p) => p.type === 'hour')?.value ?? '12');
  const minutePart = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');

  const todayIndex = weekdayMap[weekdayPart] ?? (referenceDate.getDay() + 6) % 7;
  const nowMinutes = (hourPart % 24) * 60 + minutePart;

  // Check if yesterday's service extends past midnight into early hours today
  const yesterdayIndex = (todayIndex + 6) % 7;
  const yesterday = weeklyHours[yesterdayIndex];
  if (
    yesterday &&
    yesterday.open !== null &&
    yesterday.close !== null &&
    yesterday.close > 1440 &&
    nowMinutes < yesterday.close - 1440
  ) {
    return {
      isOpen: true,
      label: `Open now · closes at ${formatMinutes(yesterday.close)}`,
      todayIndex,
    };
  }

  const today = weeklyHours[todayIndex];
  if (today && today.open !== null && today.close !== null) {
    if (nowMinutes >= today.open && nowMinutes < today.close) {
      return {
        isOpen: true,
        label: `Open now · closes at ${formatMinutes(today.close)}`,
        todayIndex,
      };
    }
    if (nowMinutes < today.open) {
      return {
        isOpen: false,
        label: `Closed · opens today at ${formatMinutes(today.open)}`,
        todayIndex,
      };
    }
  }

  for (let offset = 1; offset <= 7; offset += 1) {
    const nextIdx = (todayIndex + offset) % 7;
    const nextDay = weeklyHours[nextIdx];
    if (nextDay && nextDay.open !== null) {
      const when = offset === 1 ? 'tomorrow' : nextDay.day;
      return {
        isOpen: false,
        label: `Closed · opens ${when} at ${formatMinutes(nextDay.open)}`,
        todayIndex,
      };
    }
  }

  return {
    isOpen: false,
    label: 'Check opening hours below',
    todayIndex,
  };
}
