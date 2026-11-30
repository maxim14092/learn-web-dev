import { useState } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Steps from './components/Steps.jsx';
import Calendar from './components/Calendar.jsx';
import TimeSlots from './components/TimeSlots.jsx';
import BottomBar from './components/BottomBar.jsx';
import { today, getInitialDate, getSlots } from './data/date.js';

export default function App() {
    const initialDate = getInitialDate();
    const [currentMonth, setCurrentMonth] = useState(initialDate.getMonth());
    const [currentYear, setCurrentYear] = useState(initialDate.getFullYear());
    const [selectedDay, setSelectedDay] = useState(initialDate);
    const [selectedTime, setSelectedTime] = useState(null);
    const [slots, setSlots] = useState(() => getSlots(initialDate));
    const [message, setMessage] = useState('');

    function selectDay(date) {
        setSelectedDay(date);
        setCurrentMonth(date.getMonth());
        setCurrentYear(date.getFullYear());
        setSelectedTime(null);
        setSlots(getSlots(date));
        setMessage('');
    }

    function handleDayClick(day) {
        selectDay(new Date(currentYear, currentMonth, day));
    }

    function handleTimeClick(time) {
        setSelectedTime(time);
        setMessage('');
    }

    function changeMonth(offset) {
        const date = new Date(currentYear, currentMonth + offset, 1);
        setCurrentMonth(date.getMonth());
        setCurrentYear(date.getFullYear());
    }

    function chooseAnotherDay() {
        const previous = new Date(selectedDay);
        previous.setDate(previous.getDate() - 1);
        if (previous >= today && getSlots(previous).length > 0) {
            selectDay(previous);
        } else {
            const next = new Date(selectedDay);
            next.setDate(next.getDate() + 1);
            selectDay(next);
        }
    }

    return (
        <>
            <Header />
            <main className="container main">
                <Steps />
                <h1 className="title">Выберите дату и время</h1>
                <p className="description">
                    {slots.length === 0 ? 'Выбран день, в который все места заняты.' : 'Выберите день, затем нажмите на свободное время.'}
                </p>
                <div className="booking">
                    <Calendar year={currentYear} month={currentMonth} selectedDay={selectedDay}
                        onDayClick={handleDayClick} onMonthChange={changeMonth} />
                    <TimeSlots selectedDay={selectedDay} selectedTime={selectedTime} slots={slots}
                        onTimeClick={handleTimeClick} onAnotherDay={chooseAnotherDay} />
                </div>
                <BottomBar selectedDay={selectedDay} selectedTime={selectedTime} message={message}
                    onNext={() => setMessage('Дата и время выбраны.')} />
            </main>
            <Footer />
        </>
    );
}
