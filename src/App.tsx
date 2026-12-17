import { HabitForm } from "./components/HabitForm";
import { HabitList } from "./components/HabitList";
import { Header } from "./components/Header";
import { HabitProvider } from "./context/HabitProvider";

export default function App() {
  return <div className="max-w-2xl mx-auto p-4 flex flex-col gap-4">
    <HabitProvider>
      <Header />
      <main className="w-full max-w-3xl mx-auto py-4 flex flex-col gap-5">
        <HabitForm />
        <HabitList />
      </main>
    </HabitProvider>
  </div>;
}
