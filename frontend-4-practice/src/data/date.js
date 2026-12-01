export const MONTHS_NOMINATIVE = [
  'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
  'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
];
export const MONTHS_GENITIVE = [
  'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
  'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'
];
export const DAYS_OF_WEEK = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
const FULL_DAYS = [
  'воскресенье', 'понедельник', 'вторник', 'среда',
  'четверг', 'пятница', 'суббота'
];

export function getCalendarDays(year, month) {
  const offset = (new Date(year, month, 1).getDay() + 6) % 7;
  const count = new Date(year, month + 1, 0).getDate();
  return [...Array(offset).fill(null), ...Array.from({ length: count }, (_, i) => i + 1)];
}

export function isSameDate(a, b) {
  return Boolean(a && b && a.day === b.day && a.month === b.month && a.year === b.year);
}

export function isDateBefore(a, b) {
  return new Date(a.year, a.month, a.day) < new Date(b.year, b.month, b.day);
}

export function formatBottomDate(date, time) {
  if (!date) return 'Загрузка даты...';
  const weekday = FULL_DAYS[new Date(date.year, date.month, date.day).getDay()];
  const label = `${weekday[0].toUpperCase()}${weekday.slice(1)}, ${date.day} ${MONTHS_GENITIVE[date.month]} ${date.year}`;
  return `${label} • ${time || 'Выберите время'}`;
}

export function formatHeadingDate(date) {
  const weekday = FULL_DAYS[new Date(date.year, date.month, date.day).getDay()];
  return `${date.day} ${MONTHS_GENITIVE[date.month]}, ${weekday}`;
}
