import { useEffect, useState } from "react";

type Habit = {
  id: number;
  name: string;
};

export default function App() {
  const [habits, setHabits] = useState<Habit[]>([]);

  useEffect(() => {
    async function loadHabits() {
      const res = await fetch("/habits");
      const data = await res.json();
      setHabits(data);
    }

    loadHabits();
  }, []);

  return (
    <main>
      <h1>Habits Tracker</h1>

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
