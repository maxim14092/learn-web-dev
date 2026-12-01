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

// Состояние страницы
const state = {
    currentMonth: today.getMonth(),
    currentYear: today.getFullYear(),
    selectedDay: null,
    selectedTime: null,
    slots: []
};

// Построение календаря на 6 недель.
// В сетке также отображаются дни соседних месяцев.
function buildCalendarGrid(year, month) {
    const firstDay = new Date(year, month, 1);
    const offset = (firstDay.getDay() + 6) % 7;
    const startDate = new Date(year, month, 1 - offset);
    const days = [];

    for (let i = 0; i < 42; i++) {
        const date = new Date(startDate);
        date.setDate(startDate.getDate() + i);

        days.push({
            day: date.getDate(),
            month: date.getMonth(),
            year: date.getFullYear(),
            isCurrentMonth: date.getMonth() === month
        });
    }

    return days;
}

// Сравнение двух дат без учета времени.
function compareDates(date1, date2) {
    const first = new Date(date1.getFullYear(), date1.getMonth(), date1.getDate()).getTime();
    const second = new Date(date2.getFullYear(), date2.getMonth(), date2.getDate()).getTime();

    if (first < second) return -1;
    if (first > second) return 1;
    return 0;
}

// Проверка, можно ли выбрать дату.
function isDateSelectable(day, month, year) {
    const date = new Date(year, month, day);
    const isNewYearHoliday = month === 0 && (day === 1 || day === 2);

    return compareDates(date, today) >= 0 && !isNewYearHoliday;
}

// Учебные данные: 9-е число полностью занято,
// в другие дни часть времени может быть занята.
function getSlots(date) {
    const day = date.getDate();
    const month = date.getMonth();

    if ((month === 0 && (day === 1 || day === 2)) || day === 9) {
        return [];
    }

    return times.map(function (time, index) {
        return {
            time: time,
            busy: day !== 8 && (day + index) % 4 === 0
        };
    });
}

// Формат даты для заголовка блока со временем.
function formatDate(date) {
    return date.getDate() + ' ' + monthNames[date.getMonth()] +
        ', ' + weekDays[date.getDay()];
}

// Отрисовка календаря.
function renderCalendar() {
    document.querySelector('#month-title').textContent =
        months[state.currentMonth] + ' ' + state.currentYear;

    let html = '';

    for (const name of ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']) {
        html += '<span class="weekday">' + name + '</span>';
    }

    const days = buildCalendarGrid(state.currentYear, state.currentMonth);

    for (const date of days) {
        if (!date.isCurrentMonth) {
            html += '<span class="day other-month" aria-hidden="true">' +
                date.day + '</span>';
            continue;
        }

        const available = isDateSelectable(date.day, date.month, date.year);
        const selected = date.day === state.selectedDay.getDate() &&
            date.month === state.selectedDay.getMonth() &&
            date.year === state.selectedDay.getFullYear();

        const classes = 'day' +
            (available ? ' available-day' : '') +
            (selected ? ' selected' : '');

        html += '<button type="button" class="' + classes +
            '" data-day="' + date.day +
            '" data-month="' + date.month +
            '" data-year="' + date.year +
            '" aria-pressed="' + selected + '"' +
            (available ? '' : ' disabled') + '>' +
            date.day + '</button>';
    }

    document.querySelector('#calendar-grid').innerHTML = html;

    // После перерисовки календаря обработчики добавляются заново.
    document.querySelectorAll('#calendar-grid .available-day').forEach(function (button) {
        button.addEventListener('click', onDayClick);
    });
}

// Отрисовка свободного времени выбранного дня.
function renderTimeSlots() {
    document.querySelector('#time-title').textContent = formatDate(state.selectedDay);

    const content = document.querySelector('#time-content');
    const description = document.querySelector('#description');

    if (state.slots.length === 0) {
        description.textContent = 'Выбран день, в который все места заняты.';

        content.innerHTML =
            '<h3 class="busy-title">Нет свободных слотов</h3>' +
            '<p class="busy-text">На этот день все записи заняты. Выберите другую дату.</p>' +
            '<button type="button" class="button primary-button" id="another-day">' +
            'Выбрать другой день</button>';

        document.querySelector('#another-day').addEventListener('click', function () {
            const previous = new Date(state.selectedDay);
            previous.setDate(previous.getDate() - 1);

            if (compareDates(previous, today) >= 0 &&
                getSlots(previous).some(function (slot) { return !slot.busy; })) {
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

        html += '<button type="button" class="button time-slot' +
            (selected ? ' selected' : '') +
            '" data-time="' + slot.time +
            '" aria-pressed="' + selected + '"' +
            (slot.busy ? ' disabled title="Время занято"' : '') +
            '>' + slot.time + '</button>';
    }

    content.innerHTML = html + '</div>' +
        '<p class="time-note">Нажмите на время, чтобы продолжить.</p>';

    // После обновления списка времени обработчики добавляются заново.
    document.querySelectorAll('#time-content .time-slot:not(:disabled)').forEach(function (button) {
        button.addEventListener('click', onTimeSlotClick);
    });
}

// Выбор даты.
function selectDay(date) {
    state.selectedDay = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    state.currentMonth = date.getMonth();
    state.currentYear = date.getFullYear();
    state.selectedTime = null;
    state.slots = getSlots(date);

    renderCalendar();
    renderTimeSlots();
    updateBottomBar();
}

function onDayClick(event) {
    const button = event.currentTarget;
    const day = Number(button.dataset.day);
    const month = Number(button.dataset.month);
    const year = Number(button.dataset.year);

    selectDay(new Date(year, month, day));
}

// Выбор времени.
function onTimeSlotClick(event) {
    state.selectedTime = event.currentTarget.dataset.time;
    renderTimeSlots();
    updateBottomBar();
}

// Переключение месяца.
function changeMonth(offset) {
    const date = new Date(state.currentYear, state.currentMonth + offset, 1);

    state.currentMonth = date.getMonth();
    state.currentYear = date.getFullYear();

    renderCalendar();
}

// Обновление нижней панели.
function updateBottomBar() {
    const date = state.selectedDay;
    const weekday = weekDays[date.getDay()];
    const capitalizedWeekday = weekday[0].toUpperCase() + weekday.slice(1);

    const text = capitalizedWeekday + ', ' +
        date.getDate() + ' ' +
        monthNames[date.getMonth()] + ' ' +
        date.getFullYear();

    document.querySelector('#selection').textContent =
        text + ' • ' + (state.selectedTime || 'Выберите время');

    document.querySelector('#next-step').disabled = !state.selectedTime;
    document.querySelector('#next-message').textContent = '';
}

// Начальная настройка страницы.
function init() {
    document.querySelector('#prev-month').addEventListener('click', function () {
        changeMonth(-1);
    });

    document.querySelector('#next-month').addEventListener('click', function () {
        changeMonth(1);
    });

    document.querySelector('#next-step').addEventListener('click', function () {
        if (!state.selectedDay || !state.selectedTime) {
            document.querySelector('#next-message').textContent =
                'Сначала выберите дату и время.';
            return;
        }

        document.querySelector('#next-message').textContent =
            'Дата и время выбраны.';
    });

    // Для примера сначала выбирается 8 декабря 2026 года,
    // если эта дата еще не прошла и находится в ближайших 14 днях.
    const exampleDate = new Date(2026, 11, 8);
    const daysUntilExample = (exampleDate - today) / 86400000;

    const date = exampleDate >= today && daysUntilExample <= 14
        ? exampleDate
        : new Date(today);

    if (getSlots(date).length === 0) {
        date.setDate(date.getDate() + 1);
    }

    selectDay(date);
}

document.addEventListener('DOMContentLoaded', init);
