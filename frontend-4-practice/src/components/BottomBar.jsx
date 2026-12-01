import { formatBottomDate } from '../data/date.js';

export default function BottomBar({ selectedDate, selectedTime }) {
  return (
    <div className="bottom-bar">
      <button className="back-button" type="button">Назад</button>
      <p className="bottom-summary">{formatBottomDate(selectedDate, selectedTime)}</p>
      <button className="next-button" type="button" disabled={!selectedDate || !selectedTime}>
        Далее
      </button>
    </div>
  );
}
