// Месяц указан с нуля: 11 — декабрь.
export const today = { day: 8, month: 11, year: 2026 };

export const slotsByDate = {
  '2026-11-8': [
    { time: '10:00', available: true },
    { time: '11:30', available: true },
    { time: '13:00', available: true },
    { time: '15:00', available: true },
    { time: '16:30', available: true },
    { time: '18:00', available: true }
  ],
  '2026-11-9': []
};

export function getSlotsForDate(day, month, year) {
  return slotsByDate[`${year}-${month}-${day}`] ?? [];
}
