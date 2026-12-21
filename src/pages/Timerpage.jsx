import { useState, useEffect } from "react";

function TimerPage() {
  const [durationMinutes, setDurationMinutes] = useState(25);
  const [customInput, setCustomInput] = useState("25");
  const [seconds, setSeconds] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;

    const timer = setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          setRunning(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [running]);

  function applyMinutes(mins) {
    const valid = Math.max(1, Math.min(180, Number(mins) || 1));
    setRunning(false);
    setDurationMinutes(valid);
    setCustomInput(String(valid));
    setSeconds(valid * 60);
  }

  function reset() {
    setRunning(false);
    setSeconds(durationMinutes * 60);
  }

  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;

  return (
    <div className="min-w-0 flex-1 p-5 md:p-8">
      <h2 className="text-3xl font-bold">Focus Timer</h2>
      <p className="mt-2 text-neutral-400">Set a custom focus session.</p>

      <div className="mt-6 max-w-md rounded-2xl border border-neutral-800 bg-neutral-900 p-6">
        <div className="flex justify-center gap-2">
          {[15, 25, 60].map((preset) => (
            <button
              key={preset}
              onClick={() => applyMinutes(preset)}
              className={`rounded-lg px-3 py-1.5 text-sm ${
                durationMinutes === preset
                  ? "bg-red-400 font-medium text-black"
                  : "bg-neutral-800 text-neutral-300 hover:bg-neutral-700"
              }`}
            >
              {preset} min
            </button>
          ))}
        </div>

        <form
          className="mt-4 flex justify-center gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            applyMinutes(customInput);
          }}
        >
          <input
            type="number"
            min="1"
            max="180"
            value={customInput}
            onChange={(e) => setCustomInput(e.target.value)}
            className="w-24 rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-2 text-center outline-none focus:border-red-400"
          />
          <button
            type="submit"
            className="rounded-lg bg-neutral-800 px-4 py-2 text-sm hover:bg-neutral-700"
          >
            Set Time
          </button>
        </form>

        <p className="my-8 text-center text-6xl font-bold text-red-400">
          {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
        </p>

        <div className="flex justify-center gap-3">
          <button
            onClick={() => setRunning(!running)}
            className="rounded-lg bg-red-400 px-6 py-2 font-medium text-black hover:bg-red-300"
          >
            {running ? "Pause" : "Start"}
          </button>
          <button
            onClick={reset}
            className="rounded-lg bg-neutral-700 px-6 py-2 hover:bg-neutral-600"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default TimerPage;