import { createContext, useContext } from "react";

// Define the Habit type
export type Habit = { id: string; name: string, completions: Date[] };

type Context = {
    habits: Habit[];
    // Why return void
    // The deleteHabit function is expected to perform an action (like removing a habit from a list) but does not return any value. In TypeScript, when a function does not return anything, its return type is specified as void. This indicates that the function is intended for side effects rather than producing a value.
    addHabit: (name: string) => void;
    deleteHabit: (id: string) => void;
    toggleCompletion: (id: string, date: Date) => void;
}

export const HabitContext = createContext<null | Context>(null);

export function useHabit() {
    const context = useContext(HabitContext);
    if (!context) {
        throw new Error("useHabit must be used within a HabitProvider");
    }
    return context;
}