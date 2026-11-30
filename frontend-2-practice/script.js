// Данные календаря и времени
const months = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
    'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
const monthNames = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
    'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
const weekDays = ['воскресенье', 'понедельник', 'вторник', 'среда',
    'четверг', 'пятница', 'суббота'];
const times = ['10:00', '11:30', '13:00', '15:00', '16:30', '18:00'];

const today = new Date();
today.setHours(0, 0, 0, 0);
const state = {
    currentMonth: today.getMonth(),
    currentYear: today.getFullYear(),
    selectedDay: null,
    selectedTime: null,
    slots: []
};

// Построение календаря
function buildCalendarGrid(year, month) {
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

function isDateSelectable(day, month, year) {
    return new Date(year, month, day) >= today;
}

// Учебные данные: 9-е число полностью занято, в другие дни время различается.
function getSlots(date) {
    const day = date.getDate();
    if (day === 9) return [];
    return times.map(function (time, index) {
        return {
            time: time,
            busy: day !== 8 && (day + index) % 4 === 0
        };
    });
}

function formatDate(date) {
    return date.getDate() + ' ' + monthNames[date.getMonth()] + ', ' + weekDays[date.getDay()];
}

function renderCalendar() {
    document.querySelector('#month-title').textContent = months[state.currentMonth] + ' ' + state.currentYear;
    let html = '';
    for (const name of ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']) {
        html += '<span class="weekday">' + name + '</span>';
    }
    const days = buildCalendarGrid(state.currentYear, state.currentMonth);
    for (const day of days) {
        if (day === null) {
            html += '<span class="empty-day" aria-hidden="true"></span>';
            continue;
        }
        const available = isDateSelectable(day, state.currentMonth, state.currentYear);
        const selected = day === state.selectedDay.getDate() &&
            state.currentMonth === state.selectedDay.getMonth() &&
            state.currentYear === state.selectedDay.getFullYear();
        const classes = 'day' + (available ? ' available-day' : '') + (selected ? ' selected' : '');
        html += '<button type="button" class="' + classes + '" data-day="' + day +
            '" aria-pressed="' + selected + '"' + (available ? '' : ' disabled') + '>' + day + '</button>';
    }
    document.querySelector('#calendar-grid').innerHTML = html;
    document.querySelectorAll('.available-day').forEach(function (button) {
        button.addEventListener('click', onDayClick);
    });
}

function renderTimeSlots() {
    document.querySelector('#time-title').textContent = formatDate(state.selectedDay);
    const content = document.querySelector('#time-content');
    const description = document.querySelector('#description');
    if (state.slots.length === 0) {
        description.textContent = 'Выбран день, в который все места заняты.';
        content.innerHTML = '<h3 class="busy-title">Нет свободных слотов</h3>' +
            '<p class="busy-text">На этот день все записи заняты. Выберите другую дату.</p>' +
            '<button type="button" class="button primary-button" id="another-day">Выбрать другой день</button>';
        document.querySelector('#another-day').addEventListener('click', function () {
            const previous = new Date(state.selectedDay);
            previous.setDate(previous.getDate() - 1);
            if (previous >= today && getSlots(previous).length > 0) {
                selectDay(previous);
            } else {
                const next = new Date(state.selectedDay);
                next.setDate(next.getDate() + 1);
                selectDay(next);
            }
        });
        return;
    }
    description.textContent = 'Выберите день, затем нажмите на свободное время.';
    let html = '<p class="time-caption">Свободные слоты</p><div class="time-grid">';
    for (const slot of state.slots) {
        const selected = slot.time === state.selectedTime;
        html += '<button type="button" class="button time-slot' + (selected ? ' selected' : '') +
            '" data-time="' + slot.time + '" aria-pressed="' + selected + '"' +
            (slot.busy ? ' disabled title="Время занято"' : '') + '>' + slot.time + '</button>';
    }
    content.innerHTML = html + '</div><p class="time-note">Нажмите на время, чтобы продолжить.</p>';
    document.querySelectorAll('.time-slot:not(:disabled)').forEach(function (button) {
        button.addEventListener('click', onTimeSlotClick);
    });
}

// Обработка выбора даты и времени
function selectDay(date) {
    state.selectedDay = date;
    state.currentMonth = date.getMonth();
    state.currentYear = date.getFullYear();
    state.selectedTime = null;
    state.slots = getSlots(date);
    renderCalendar();
    renderTimeSlots();
    updateBottomBar();
}

function onDayClick(event) {
    const day = Number(event.currentTarget.dataset.day);
    selectDay(new Date(state.currentYear, state.currentMonth, day));
}

function onTimeSlotClick(event) {
    state.selectedTime = event.currentTarget.dataset.time;
    renderTimeSlots();
    updateBottomBar();
}

function changeMonth(offset) {
    const date = new Date(state.currentYear, state.currentMonth + offset, 1);
    state.currentMonth = date.getMonth();
    state.currentYear = date.getFullYear();
    renderCalendar();
}

function updateBottomBar() {
    const date = state.selectedDay;
    const weekday = weekDays[date.getDay()];
    const text = weekday[0].toUpperCase() + weekday.slice(1) + ', ' +
        date.getDate() + ' ' + monthNames[date.getMonth()] + ' ' + date.getFullYear();
    document.querySelector('#selection').textContent = text + ' • ' + (state.selectedTime || 'Выберите время');
    document.querySelector('#next-step').disabled = !state.selectedTime;
    document.querySelector('#next-message').textContent = '';
}

function init() {
    document.querySelector('#prev-month').addEventListener('click', function () {
        changeMonth(-1);
    });
    document.querySelector('#next-month').addEventListener('click', function () {
        changeMonth(1);
    });
    document.querySelector('#next-step').addEventListener('click', function () {
        document.querySelector('#next-message').textContent = 'Дата и время выбраны.';
    });

    // Сохраняем дату из макета, если она ещё не прошла.
    const exampleDate = new Date(2026, 11, 8);
    const date = exampleDate >= today && (exampleDate - today) / 86400000 <= 14
        ? exampleDate : new Date(today);
    if (getSlots(date).length === 0) date.setDate(date.getDate() + 1);
    selectDay(date);
}

document.addEventListener('DOMContentLoaded', init);
