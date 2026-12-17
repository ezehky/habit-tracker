import { useState } from "react";
import { HabitForm } from "./components/HabitForm";
import { HabitList } from "./components/HabitList";
import { Header } from "./components/Header";
import { HabitProvider } from "./context/HabitProvider";
import { addWeeks, eachDayOfInterval, startOfWeek } from "date-fns";

export default function App() {
  const [weekOffset, setWeekOffset] = useState(0);
  const week = addWeeks(new Date(), weekOffset);
  const visibleDates = eachDayOfInterval({
    start: startOfWeek(week, { weekStartsOn: 1 }), // Start of the week (Monday)
    end: addWeeks(startOfWeek(week, { weekStartsOn: 1 }), 1) // End of the week (Sunday)
  });

  return <div className="max-w-2xl mx-auto p-4 flex flex-col gap-4">
    <HabitProvider>
      <Header
        visibleDates={visibleDates}
        onPrev={() => setWeekOffset(prev => prev - 1)}
        onNext={() => setWeekOffset(prev => prev + 1)}
      />
      <main className="w-full max-w-3xl mx-auto py-4 flex flex-col gap-5">
        <HabitForm />
        <HabitList visibleDates={visibleDates} />
      </main>
    </HabitProvider>
  </div>;
}
