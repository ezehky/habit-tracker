import { useState, type SubmitEvent } from "react";
import { Button } from "./Button";

type HabitFormProps = {
    addHabit: (name: string) => void;
};

export function HabitForm({ addHabit }: HabitFormProps) {
    const [name, setName] = useState("");

    const handleSubmit = (e: SubmitEvent) => {
        e.preventDefault();
        // Handle form submission
        
        if (name.trim() === "") return; // Prevent submission if the name is empty

        setName(""); // Clear the input field after submission

        addHabit(name)
    };

    return <form className="flex gap-2" onSubmit={handleSubmit}>
        <label htmlFor="habit-name" className="text-sm font-semibold sr-only">Habit Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} type="text" id="habit-name" className="flex-1 px-4 py-2  bg-zinc-800 text-zinc-100 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-zinc-500" placeholder="Enter new habit..." />
        <Button
            disabled={name.trim() === ""}
        >Add Habit</Button>
    </form>;
  }