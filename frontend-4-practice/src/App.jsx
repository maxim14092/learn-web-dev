import { useEffect, useRef, useState } from 'react';
import { fetchSlots, fetchToday } from './api.js';
import Header from './components/Header.jsx';
import Steps from './components/Steps.jsx';
import Calendar from './components/Calendar.jsx';
import TimeSlots from './components/TimeSlots.jsx';
import BottomBar from './components/BottomBar.jsx';
import Footer from './components/Footer.jsx';
import { isDateBefore, isSameDate } from './data/date.js';

export default function App() {
  const [today, setToday] = useState(null);
  const [currentMonth, setCurrentMonth] = useState(null);
  const [currentYear, setCurrentYear] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);

  const [calendarLoading, setCalendarLoading] = useState(true);
  const [calendarError, setCalendarError] = useState('');
  const [todayReload, setTodayReload] = useState(0);

  const [slots, setSlots] = useState([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [slotsError, setSlotsError] = useState('');
  const [slotsReload, setSlotsReload] = useState(0);
  const slotsRequestId = useRef(0);

  // При открытии страницы получаем дату по умолчанию с сервера.
  useEffect(() => {
    let cancelled = false;
    setCalendarLoading(true);
    setCalendarError('');

    fetchToday()
      .then((serverToday) => {
        if (cancelled) return;

        const valid = Number.isInteger(serverToday.day) &&
          Number.isInteger(serverToday.month) &&
          Number.isInteger(serverToday.year) &&
          serverToday.day >= 1 && serverToday.month >= 0 && serverToday.month <= 11;

        if (!valid) throw new Error('Сервер вернул некорректную дату.');

        setToday(serverToday);
        setCurrentMonth(serverToday.month);
        setCurrentYear(serverToday.year);
        setSelectedDate(serverToday);
      })
      .catch((error) => {
        if (!cancelled) setCalendarError(error.message || 'Не удалось загрузить календарь.');
      })
      .finally(() => {
        if (!cancelled) setCalendarLoading(false);
      });

    return () => { cancelled = true; };
  }, [todayReload]);

  // Слоты загружаются при выборе даты. Старые ответы игнорируются.
  useEffect(() => {
    if (!selectedDate) return undefined;

    const requestId = ++slotsRequestId.current;
    setSlotsLoading(true);
    setSlotsError('');
    setSlots([]);
    setSelectedTime(null);

    fetchSlots(selectedDate)
      .then((result) => {
        if (requestId !== slotsRequestId.current) return;

        if (!isSameDate(result.date, selectedDate)) {
          setSlotsError('Сервер вернул данные для другой даты. Повторите запрос.');
          return;
        }

        setSlots(Array.isArray(result.slots) ? result.slots : []);
      })
      .catch((error) => {
        if (requestId === slotsRequestId.current) {
          setSlotsError(error.message || 'Не удалось загрузить слоты.');
        }
      })
      .finally(() => {
        if (requestId === slotsRequestId.current) setSlotsLoading(false);
      });

    return () => {
      if (requestId === slotsRequestId.current) slotsRequestId.current += 1;
    };
  }, [selectedDate?.day, selectedDate?.month, selectedDate?.year, slotsReload]);

  function handleSelectDay(day) {
    if (!today) return;
    const date = { day, month: currentMonth, year: currentYear };
    if (isDateBefore(date, today)) return;
    setSelectedDate(date);
    setSelectedTime(null);
  }

  function changeMonth(direction) {
    if (!today) return;
    const next = new Date(currentYear, currentMonth + direction, 1);
    const month = next.getMonth();
    const year = next.getFullYear();

    if (year < today.year || (year === today.year && month < today.month)) return;

    setCurrentMonth(month);
    setCurrentYear(year);
    setSelectedDate({
      day: year === today.year && month === today.month ? today.day : 1,
      month,
      year
    });
    setSelectedTime(null);
  }

  function retryToday() {
    setToday(null);
    setSelectedDate(null);
    setCalendarLoading(true);
    setTodayReload((value) => value + 1);
  }

  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <div className="container">
          <Steps />
          <section className="intro">
            <h1>Выберите дату и время</h1>
            <p>Выберите день, затем нажмите на свободное время.</p>
          </section>

          {calendarError ? (
            <div className="page-error" role="alert">
              <strong>Не удалось загрузить календарь.</strong>
              <p>{calendarError}</p>
              <button className="retry-button" type="button" onClick={retryToday}>
                Повторить загрузку
              </button>
            </div>
          ) : (
            <div className="booking-layout">
              {calendarLoading || !today ? (
                <section className="panel calendar-panel calendar-wait">
                  <div className="loading-large">
                    <span className="spinner" />Загрузка...
                  </div>
                </section>
              ) : (
                <Calendar
                  year={currentYear}
                  month={currentMonth}
                  today={today}
                  selectedDate={selectedDate}
                  onSelectDay={handleSelectDay}
                  onPrevMonth={() => changeMonth(-1)}
                  onNextMonth={() => changeMonth(1)}
                />
              )}

              <TimeSlots
                selectedDate={selectedDate}
                slots={slots}
                selectedTime={selectedTime}
                loading={slotsLoading}
                error={slotsError}
                onSelectTime={setSelectedTime}
                onRetry={() => setSlotsReload((value) => value + 1)}
              />
            </div>
          )}

          <BottomBar selectedDate={selectedDate} selectedTime={selectedTime} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
