import { useEffect, useState, type SubmitEvent } from "react";

type Habit = {
  id: number;
  name: string;
};

export default function App() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [name, setName] = useState("");

  useEffect(() => {
    async function loadHabits() {
      const res = await fetch("/habits");
      const data = await res.json();
      setHabits(data);
    }

    loadHabits();
  }, []);

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault();

    const res = await fetch("/habits", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });

    if (!res.ok) {
      return;
    }

    const habit = await res.json();

    setHabits([...habits, habit]);

    setName("");
  }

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

      {habits.length === 0 ? (
        <p>No habits yet :(</p>
      ) : (
        <ul>
          {habits.map((habit) => (
            <li key={habit.id}>{habit.name}</li>
          ))}
        </ul>
      )}
    </main>
  );
}
