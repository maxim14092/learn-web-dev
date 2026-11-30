export default function Steps() {
    return (
        <nav className="steps" aria-label="Этапы записи">
                    <span className="step">1. Главная</span>
                <span className="step">2. Мастер</span>
                <span className="step">3. Услуга</span>
                <span className="step current-step" aria-current="step">4. Дата и время</span>
                <span className="step">5. Контакты</span>
                <span className="step">6. Подтверждение</span>
            </nav>
    );
}
