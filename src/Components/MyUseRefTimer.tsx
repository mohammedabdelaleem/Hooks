import { useRef, useState } from "react";

export default function MyUseRefTimer() {
  const [count, setCount] = useState(0);

  const intervalRef = useRef<number | null>(null);

  function startTimer() {
    if (intervalRef.current !== null) return; // If the timer is already running, do nothing. This prevents multiple intervals from being set if the user clicks the "Start" button multiple times. It ensures that only one interval is active at a time, preventing unexpected behavior and potential memory leaks.

    // setInterval tells the browser to execute a function repeatedly, with a fixed time delay between each call.

    /*
    setInterval returns a number that represents the ID of the interval, 
    which can be used to clear the interval later.
    We store this ID in the intervalRef.current so that we can access it later when we want to stop the timer.
    */
    intervalRef.current = window.setInterval(() => { 
      setCount((prev) => prev + 1);
    }, 1000);
  }

  function stopTimer() {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current); // clearInterval is a built-in JavaScript function that stops the execution of a function that was set to run repeatedly using setInterval. stop timer does not mean that the timer is reset to 0, it just stops the timer from running. The count will remain at its current value until the timer is started again.
      intervalRef.current = null;
    }
  }

  function resetTimer() {
    setCount(0);
    stopTimer(); // Stop the timer when resetting to prevent it from continuing to increment after being reset.
  }

  return (
    <>
      <h1>Timer: {count}</h1>

      <button onClick={startTimer}>Start</button>
      <button onClick={stopTimer}>Stop</button>
      <button onClick={resetTimer}>Reset</button>
    </>
  );
}