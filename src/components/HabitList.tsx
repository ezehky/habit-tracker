import { Button } from "./Button";
import { eachDayOfInterval, startOfWeek, endOfWeek, format, isFuture, isSameDay, subDays } from "date-fns";
import { useHabit, type Habit } from "../context/useHabit";

type HabitListProps = {
    visibleDates: Date[];
};

export function HabitList({ visibleDates }: HabitListProps) {
    const { habits } = useHabit();

    if (habits.length === 0) {
        return <div className="bg-zinc-800 p-4 rounded-lg flex flex-col gap-2 items-center justify-center">
            <p className="text-sm text-zinc-400">No habits added yet. Add one above to get started.</p>
        </div>;
    }

    return <div className="flex flex-col gap-2">
        {habits.map(habit => (
            <HabitItem visibleDates={visibleDates} key={habit.id} habit={habit} />
        ))}
    </div>;
}

// Define the props for the HabitItem component
type HabitItemProps = {
    habit: Habit;
    visibleDates: Date[];
};

// Define the HabitItem component that takes a habit prop and displays its name
function HabitItem({ habit, visibleDates }: HabitItemProps) {
    const { deleteHabit, toggleCompletion } = useHabit();

    const streak = getStreak(habit.completions);

    return <div className="bg-zinc-800 p-4 flex flex-col gap-3">
        <div className="flex items-center justify-between">
            <div className="flex gap-3 items-center">
                <span className="">{habit.name}</span>
                {
                    streak !== 0 && <span className="text-sm text-zinc-400">🔥 {streak}</span>
                }
            </div>
            <Button variant="danger" size="xs" onClick={() => deleteHabit(habit.id)}>
                <span className="sr-only">Delete Habit</span>
                🗑
            </Button>
        </div>
        <div className="flex gap-1.5">
            {visibleDates.map(date => (
                <Button
                    size="xs"
                    variant={habit.completions.some(d => isSameDay(date, d)) ? "success" : "secondary"}
                    key={date.toISOString()}
                    className="flex-1 flex flex-col gap-1"
                    disabled={isFuture(date)}
                    onClick={() => toggleCompletion(habit.id, date)}
                >
                    <span className="font-medium">{format(date, 'EEE')}</span>
                    <span>{format(date, 'd')}</span>
                </Button>
            ))}
        </div>
    </div>;
}

function getStreak(completions: Date[]): number {
    let streak = 0;
    let date = new Date();

    while (completions.some(d => isSameDay(d, date))) {
        streak++;
        date = subDays(date, 1); // Move to the previous day
    }

    return streak;
}