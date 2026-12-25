import { useEffect, useState } from "react";
import TimerDisplay from "./TimerDisplay";
import TimerControls from "./TimerControls";

function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  
  useEffect(() => {
    if (!isRunning) return;

    const id = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);

    return () => clearInterval(id);
  }, [isRunning]);

  const handleToggle = () => setIsRunning(!isRunning);
  const handleBack = () => setSeconds((s) => Math.max(0, s - 5));
  const handleForward = () => setSeconds((s) => s + 5);
  const handleReset = () => {
    setSeconds(0);
    setIsRunning(false);
  };

  return (
    <>
      <h3>Таймер</h3>
      <TimerDisplay seconds={seconds} />
      <TimerControls
        isRunning={isRunning}
        onToggle={handleToggle}
        onBack={handleBack}
        onForward={handleForward}
        onReset={handleReset}
      />
    </>
  );
}

export default Timer;
