function TimerDisplay({ seconds }) {
  const minutesOnDisplay = String(Math.floor(seconds / 60)).padStart(2, '0');
  const secondsOnDisplay = String(seconds % 60).padStart(2, '0');

  return (
    <p>{minutesOnDisplay}:{secondsOnDisplay}</p>
  );
}

export default TimerDisplay;
