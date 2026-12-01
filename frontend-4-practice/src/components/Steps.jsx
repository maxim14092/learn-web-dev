const steps = [
  '1. Главная', '2. Мастер', '3. Услуга',
  '4. Дата и время', '5. Контакты', '6. Подтверждение'
];

export default function Steps() {
  return (
    <nav className="steps" aria-label="Этапы записи">
      {steps.map((step, index) => (
        <div className={`step ${index === 3 ? 'step-active' : ''}`} key={step}>
          {step}
        </div>
      ))}
    </nav>
  );
}
