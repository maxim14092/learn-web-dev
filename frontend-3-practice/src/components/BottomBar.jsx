import { weekDays, monthNames } from '../data/date.js';

export default function BottomBar({ selectedDay, selectedTime, onNext, message }) {
    const weekday = weekDays[selectedDay.getDay()];
    const dateText = weekday[0].toUpperCase() + weekday.slice(1) + ', ' + selectedDay.getDate()
        + ' ' + monthNames[selectedDay.getMonth()] + ' ' + selectedDay.getFullYear();

    return (
        <>
            <div className="bottom-bar">
                <button className="button back-button" type="button">Назад</button>
                <p className="selection" aria-live="polite">{dateText} • {selectedTime || 'Выберите время'}</p>
                <button className="button primary-button next-button" type="button"
                    disabled={!selectedTime} onClick={onNext}>Далее</button>
            </div>
            <p className="calendar-note" aria-live="polite">{message}</p>
        </>
    );
}
