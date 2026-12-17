import { Button } from "./Button";
import { eachDayOfInterval, startOfWeek, endOfWeek, format, isFuture } from "date-fns";

// Define the Habit type
export type Habit = { id: string; name: string };

// Define the props for the HabitList component
type HabitListProps = {
    habits: Habit[];
};

export function HabitList({ habits }: HabitListProps) {
    // const habits: { id: string; name: string }[] = [
    //     { id: '1', name: 'Cook Soup' },
    //     { id: '2', name: 'Read a Book' },
    //     { id: '3', name: 'Exercise for 30 minutes' }
    // ];

    if (habits.length === 0) {
        return <div className="bg-zinc-800 p-4 rounded-lg flex flex-col gap-2 items-center justify-center">
            <p className="text-sm text-zinc-400">No habits added yet. Add one above to get started.</p>
        </div>;
    }

    return <div className="flex flex-col gap-2">
        {habits.map(habit => (
            <HabitItem key={habit.id} habit={habit} />
        ))}
    </div>;
}

// Define the props for the HabitItem component
type HabitItemProps = {
    habit: Habit;
};

// Define the HabitItem component that takes a habit prop and displays its name
function HabitItem({ habit }: HabitItemProps) {
    const visibleDates = eachDayOfInterval({
        start: startOfWeek(new Date(), { weekStartsOn: 1 }), // Start of the week (Monday)
        end: endOfWeek(new Date(), { weekStartsOn: 1 }) // End of the week (Sunday)
    })

    return <div className="bg-zinc-800 p-4 flex flex-col gap-3">
        <div className="flex items-center justify-between">
            <div className="flex gap-3 items-center">
                <span className="">{habit.name}</span>
                <span className="text-sm text-zinc-400">🔥 3</span>
            </div>
            <Button variant="danger" size="xs">Delete</Button>
        </div>
        <div className="flex gap-1.5">
            {visibleDates.map(date => (
                <Button size="xs" variant="secondary" key={date.toISOString()} className="flex-1 flex flex-col gap-1" disabled={isFuture(date)}>
                    <span className="font-medium">{format(date, 'EEE')}</span>
                    <span>{format(date, 'd')}</span>
                </Button>
            ))}
        </div>
    </div>;
}