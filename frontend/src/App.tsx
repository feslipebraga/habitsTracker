import { useEffect, useState, type SubmitEvent } from "react";
import type { Habit } from "./types";
import HabitList from "./components/HabitList";

export default function App() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadHabits() {
      const res = await fetch("/habits");
      const data = await res.json();
      setHabits(data);
    }

    loadHabits();
  }, []);

  const handleSubmit = async (event: SubmitEvent) => {
    event.preventDefault();

    const res = await fetch("/habits", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error);
      return;
    }
    setError("");

    setHabits([...habits, data]);
    setName("");
  };

  const handleDelete = async (id: number) => {
    const res = await fetch(`/habits/${id}`, {
      method: "DELETE",
    });

    if (!res.ok) {
      setError("Could not delete the habit");
      return;
    }

    setHabits(habits.filter((habit) => habit.id !== id));
  };

  return (
    <main>
      <h1>Habits Tracker</h1>

      <form onSubmit={handleSubmit}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="New habit"
        />
        <button type="submit">Add</button>
      </form>

      {error && <p>{error}</p>}
      <HabitList habits={habits} onDelete={handleDelete} />
    </main>
  );
}
