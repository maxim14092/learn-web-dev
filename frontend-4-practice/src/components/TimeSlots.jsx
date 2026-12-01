import { formatHeadingDate } from '../data/date.js';

export default function TimeSlots({
  selectedDate, slots, selectedTime, loading, error, onSelectTime, onRetry
}) {
  if (!selectedDate) {
    return (
      <section className="panel slots-panel">
        <p className="muted-message">Сначала загрузите календарь.</p>
      </section>
    );
  }

  return (
    <section className="panel slots-panel">
      <h2 className="slots-title">{formatHeadingDate(selectedDate)}</h2>
      <p className="slots-subtitle">Свободные слоты</p>

      {loading ? (
        <div className="slots-message" role="status">
          <span className="spinner" />
          Загрузка слотов...
        </div>
      ) : error ? (
        <div className="error-state" role="alert">
          <p>{error}</p>
          <button className="retry-button" type="button" onClick={onRetry}>Повторить</button>
        </div>
      ) : slots.filter((slot) => slot.available).length === 0 ? (
        <div className="empty-slots">
          <strong>Нет свободных слотов</strong>
          <p>На этот день все записи заняты. Выберите другую дату.</p>
        </div>
      ) : (
        <div className="slots-grid">
          {slots.map((slot) => (
            <button
              className={`slot-button ${selectedTime === slot.time ? 'slot-selected' : ''}`}
              type="button"
              key={slot.time}
              disabled={!slot.available}
              onClick={() => onSelectTime(slot.time)}
            >
              {slot.time}
            </button>
          ))}
        </div>
      )}

      {!loading && !error && slots.some((slot) => slot.available) && (
        <p className="slots-hint">Нажмите на время, чтобы продолжить.</p>
      )}
    </section>
  );
}
