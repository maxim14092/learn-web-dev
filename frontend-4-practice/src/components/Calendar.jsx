import {
  DAYS_OF_WEEK, MONTHS_NOMINATIVE, getCalendarDays, isDateBefore
} from '../data/date.js';

export default function Calendar({
  year, month, today, selectedDate, onSelectDay, onPrevMonth, onNextMonth
}) {
  const days = getCalendarDays(year, month);

  return (
    <section className="panel calendar-panel">
      <div className="panel-heading">
        <h2>{MONTHS_NOMINATIVE[month]} {year}</h2>
        <div className="month-controls">
          <button
            className="month-button"
            type="button"
            onClick={onPrevMonth}
            disabled={year < today.year || (year === today.year && month <= today.month)}
            aria-label="Предыдущий месяц"
          >‹</button>
          <button
            className="month-button"
            type="button"
            onClick={onNextMonth}
            aria-label="Следующий месяц"
          >›</button>
        </div>
      </div>

      <div className="calendar-grid calendar-weekdays">
        {DAYS_OF_WEEK.map((day) => <span key={day}>{day}</span>)}
      </div>

      <div className="calendar-grid calendar-days">
        {days.map((day, index) => {
          if (day === null) return <span className="calendar-empty" key={`empty-${index}`} />;

          const date = { day, month, year };
          const disabled = isDateBefore(date, today);
          const selected = selectedDate &&
            selectedDate.day === day &&
            selectedDate.month === month &&
            selectedDate.year === year;

          return (
            <button
              className={`day-button ${selected ? 'day-selected' : ''}`}
              type="button"
              key={day}
              disabled={disabled}
              onClick={() => onSelectDay(day)}
              aria-pressed={Boolean(selected)}
            >
              {day}
            </button>
          );
        })}
      </div>

      <p className="calendar-hint">Прошедшие даты недоступны для выбора.</p>
    </section>
  );
}
