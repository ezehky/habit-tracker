import { useState } from "react";
import { HabitForm } from "./components/HabitForm";
import { HabitList, type Habit } from "./components/HabitList";
import { Header } from "./components/Header";

export default function App() {
  const [habits, setHabits] = useState<Habit[]>([]);

  function addHabit(name: string) {
    const newHabit: Habit = {
      id: crypto.randomUUID(),
      name,
    };

    setHabits((prevHabits) => [...prevHabits, newHabit]);
  }

  function deleteHabit(id: string) {
    setHabits((prevHabits) => prevHabits.filter((habit) => habit.id !== id));
  }

  return <div className="max-w-2xl mx-auto p-4 flex flex-col gap-4">
    <Header />
    <main className="w-full max-w-3xl mx-auto py-4 flex flex-col gap-5">
      <HabitForm addHabit={addHabit} />
      <HabitList habits={habits} deleteHabit={deleteHabit} />
    </main>
  </div>;
}
