function TimerControls({ isRunning, onToggle, onBack, onForward, onReset }) {
  return (
    <>
      <button
        type="button"
        onClick={onToggle}
      >
        {isRunning ? 'Стоп' : 'Старт'}
      </button>
      <button
        type="button"
        onClick={onBack}
      >-5</button>
      <button
        type="button"
        onClick={onForward}
      >+5</button>
      <button
        type="button"
        onClick={onReset}
      >Сброс</button>
    </>
  );
}

export default TimerControls;
