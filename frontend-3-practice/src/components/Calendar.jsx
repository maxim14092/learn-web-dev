import { months, buildCalendarGrid, isDateSelectable } from '../data/date.js';

const weekdays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

export default function Calendar({ year, month, selectedDay, onDayClick, onMonthChange }) {
    const days = buildCalendarGrid(year, month);

    return (
        <section className="calendar">
            <div className="calendar-heading">
                <h2 className="calendar-title">{months[month]} {year}</h2>
                <div className="month-navigation">
                    <button className="button month-button" type="button" aria-label="Предыдущий месяц"
                        onClick={() => onMonthChange(-1)}>‹</button>
                    <button className="button month-button" type="button" aria-label="Следующий месяц"
                        onClick={() => onMonthChange(1)}>›</button>
                </div>
            </div>
            <div className="calendar-grid">
                {weekdays.map(name => <span className="weekday" key={name}>{name}</span>)}
                {days.map((day, index) => {
                    if (day === null) return <span className="empty-day" key={'empty-' + index} aria-hidden="true" />;
                    const available = isDateSelectable(day, month, year);
                    const selected = day === selectedDay.getDate() && month === selectedDay.getMonth()
                        && year === selectedDay.getFullYear();
                    const classes = 'day' + (available ? ' available-day' : '') + (selected ? ' selected' : '');
                    return (
                        <button key={day} type="button" className={classes} disabled={!available}
                            aria-pressed={selected} onClick={() => onDayClick(day)}>{day}</button>
                    );
                })}
            </div>
            <p className="calendar-note">Прошедшие даты недоступны для выбора.</p>
        </section>
    );
}
