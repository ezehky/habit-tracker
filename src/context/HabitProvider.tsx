import { isSameDay } from "date-fns";
import { useState, type ReactNode } from "react";
import { HabitContext, type Habit } from "./useHabit";
import { useLocalStorage } from "../hooks/useLocalStorage";

export function HabitProvider ({ children }: { children: ReactNode }) {
    const [habits, setHabits] = useLocalStorage<Habit[]>("Habits", []);

    function addHabit(name: string) {
        const newHabit: Habit = {
        id: crypto.randomUUID(),
        name,
        completions: []
        };

        setHabits((prevHabits) => [...prevHabits, newHabit]);
    }

    function deleteHabit(id: string) {
        setHabits((prevHabits) => prevHabits.filter((habit) => habit.id !== id));
    }

    function toggleCompletion(habitId: string, date: Date) {
        setHabits((prevHabits) =>
        prevHabits.map((habit) => {
            if (habit.id === habitId) {
            const isCompleted = habit.completions.some((d) => isSameDay(d, date));
            const updatedCompletions = isCompleted
                ? habit.completions.filter((d) => !isSameDay(d, date))
                : [...habit.completions, date];

            return { ...habit, completions: updatedCompletions };
            }
            return habit;
        })
        );
    }

    return (
        <HabitContext.Provider value={{ habits, addHabit, deleteHabit, toggleCompletion }}>
            {children}
        </HabitContext.Provider>
    );
}