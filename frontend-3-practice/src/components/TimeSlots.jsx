import { formatDate } from '../data/date.js';

export default function TimeSlots({ selectedDay, selectedTime, slots, onTimeClick, onAnotherDay }) {
    return (
        <section className="time-panel" aria-live="polite">
            <h2 className="time-title">{formatDate(selectedDay)}</h2>
            {slots.length === 0 ? (
                <>
                    <h3 className="busy-title">Нет свободных слотов</h3>
                    <p className="busy-text">На этот день все записи заняты. Выберите другую дату.</p>
                    <button className="button primary-button" type="button" onClick={onAnotherDay}>Выбрать другой день</button>
                </>
            ) : (
                <>
                    <p className="time-caption">Свободные слоты</p>
                    <div className="time-grid">
                        {slots.map(slot => (
                            <button key={slot.time} type="button"
                                className={'button time-slot' + (slot.time === selectedTime ? ' selected' : '')}
                                disabled={slot.busy} title={slot.busy ? 'Время занято' : undefined}
                                aria-pressed={slot.time === selectedTime} onClick={() => onTimeClick(slot.time)}>
                                {slot.time}
                            </button>
                        ))}
                    </div>
                    <p className="time-note">Нажмите на время, чтобы продолжить.</p>
                </>
            )}
        </section>
    );
}
