// Данные календаря и времени
export const months = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
    'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
export const monthNames = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
    'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
export const weekDays = ['воскресенье', 'понедельник', 'вторник', 'среда',
    'четверг', 'пятница', 'суббота'];
const times = ['10:00', '11:30', '13:00', '15:00', '16:30', '18:00'];

export const today = new Date();
today.setHours(0, 0, 0, 0);
// Построение календаря
export function buildCalendarGrid(year, month) {
    const firstDay = new Date(year, month, 1).getDay();
    const offset = (firstDay + 6) % 7;
    const daysCount = new Date(year, month + 1, 0).getDate();
    const days = [];
    for (let i = 0; i < offset; i++) {
        days.push(null);
    }
    for (let day = 1; day <= daysCount; day++) {
        days.push(day);
    }
    return days;
}

export function isDateSelectable(day, month, year) {
    return new Date(year, month, day) >= today;
}

// Учебные данные: 9-е число полностью занято, в другие дни время различается.
export function getSlots(date) {
    const day = date.getDate();
    if (day === 9) return [];
    return times.map(function (time, index) {
        return {
            time: time,
            busy: day !== 8 && (day + index) % 4 === 0
        };
    });
}

export function formatDate(date) {
    return date.getDate() + ' ' + monthNames[date.getMonth()] + ', ' + weekDays[date.getDay()];
}

// Дата из макета, если она ещё доступна.
export function getInitialDate() {
    const exampleDate = new Date(2026, 11, 8);
    const date = exampleDate >= today && (exampleDate - today) / 86400000 <= 14
        ? exampleDate : new Date(today);
    if (getSlots(date).length === 0) date.setDate(date.getDate() + 1);
    return date;
}
