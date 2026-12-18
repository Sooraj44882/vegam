import { useState } from "react";
import Task from "../Components/Task";
import Timer from "../Components/Timer";



function Dashboard({tasks,taskCounter,deleteTask,check,setTasks}) {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  function addTask() {
    if (title.trim() === "") return;

    const newTask = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setTitle("");
    setDescription("");
  }

  const totalTasks = tasks.length;
  const doneTasks = taskCounter();
  const remainingTasks = totalTasks - doneTasks;
  const percentage =
    totalTasks === 0 ? 0 : Math.round((doneTasks / totalTasks) * 100);

  return (
    <div className="min-w-0 flex-1">
      <main id="dashboard" className="p-5 md:p-8">
        <h2 className="text-3xl font-bold">Focus. Let’s lock in.</h2>

        <p className="mt-2 text-neutral-400">
          Track your work and build good habits.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-5 xl:grid-cols-2">
          <section
            id="tasks"
            className="rounded-2xl border border-neutral-800 bg-neutral-900 p-5"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold">Today's Tasks</h3>

              <span className="text-red-400">
                {doneTasks} / {totalTasks}
              </span>
            </div>

            <form
              className="mt-5 space-y-3"
              onSubmit={(e) => {
                e.preventDefault();
                addTask();
              }}
            >
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Task title"
                className="w-full rounded-lg border border-neutral-700 bg-neutral-950 p-3 outline-none focus:border-red-400"
              />

              <input
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Description (optional)"
                className="w-full rounded-lg border border-neutral-700 bg-neutral-950 p-3 outline-none focus:border-red-400"
              />

              <button
                type="submit"
                className="rounded-lg bg-red-400 px-4 py-2 font-medium text-black transition hover:bg-red-300"
              >
                + Add Task
              </button>
            </form>

            <div className="mt-5 max-h-105 space-y-3 overflow-y-auto pr-2">
              {tasks.map((task) => (
                <Task
                  key={task.id}
                  title={task.title}
                  description={task.description}
                  completed={task.completed}
                  onComplete={() => check(task.id)}
                  onDelete={() => {
                    deleteTask(task.id);
                  }}
                />
              ))}
            </div>
          </section>

          <section
            id="focus-timer"
            className="rounded-2xl border border-neutral-800 bg-neutral-900 p-5"
          >
            <h3 className="text-xl font-bold">Focus Timer</h3>

            <p className="mt-2 text-sm text-neutral-400">
              Take it one session at a time.
            </p>

            <Timer />
          </section>

          <section className="rounded-2xl border border-neutral-800 bg-neutral-900 p-5 xl:col-span-2">
            <h3 className="text-xl font-bold">Your progress</h3>
  
            <p className="mt-1 text-sm text-neutral-400">
            today stats
            </p>

            <div className="mt-5">
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-neutral-400">Daily Completion</span>
                <span className="font-bold text-red-400">{percentage}%</span>
              </div>

              <div className="h-3 w-full overflow-hidden rounded-full bg-neutral-800">
                <div
                  className="h-full bg-red-400 transition-all duration-300"
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-4 text-center">
              <div className="rounded-xl border border-neutral-800 bg-neutral-950 p-4">
                <p className="text-2xl font-bold text-white">{totalTasks}</p>
                <p className="mt-1 text-xs text-neutral-400">Total Tasks</p>
              </div>

              <div className="rounded-xl border border-neutral-800 bg-neutral-950 p-4">
                <p className="text-2xl font-bold text-red-400">{doneTasks}</p>
                <p className="mt-1 text-xs text-neutral-400">Completed</p>
              </div>

              <div className="rounded-xl border border-neutral-800 bg-neutral-950 p-4">
                <p className="text-2xl font-bold text-neutral-300">
                  {remainingTasks}
                </p>
                <p className="mt-1 text-xs text-neutral-400">Remaining</p>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

export default Dashboard