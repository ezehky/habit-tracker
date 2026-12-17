import { format, isToday } from "date-fns";
import { useHabit } from "../context/useHabit";
import { Button } from "./Button";

type HeaderProps = {
  visibleDates: Date[];
  onPrev: () => void;
  onNext: () => void;
};

export function Header({ visibleDates, onPrev, onNext }: HeaderProps) {
  const { habits } = useHabit();

  const doneToday = habits.filter(habit => habit.completions.some(c => isToday(c))).length;
  const dateRange = `${format(visibleDates[0], 'MMM d')} - ${format(visibleDates.at(-1)!, 'MMM d')}`;

    return <header className="w-full border-b border-zinc-800 py-4 flex items-center justify-between">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold">Habit Tracker</h1>
        <span className="text-sm text-zinc-400">
          {doneToday} / {habits.length} done today.
        </span>
      </div>
      <div className="flex flex-col gap-2 items-end">
        <span className="text-sm text-zinc-400">{dateRange}</span>
        <div className="flex items-center gap-3">
          <Button onClick={onPrev}>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </Button>
          
          <Button onClick={onNext} disabled={visibleDates.some(d => isToday(d))}>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </Button>
        </div>
      </div>
    </header>;
  }