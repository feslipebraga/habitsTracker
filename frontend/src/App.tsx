import { useEffect, useState, type SubmitEvent } from "react";
import type { Habit } from "./types";
import HabitList from "./components/HabitList";

const CONNECTION_ERROR = "Não foi possível conectar-se ao servidor";

export default function App() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    async function loadHabits() {
      try {
        const res = await fetch("/habits");
        const data = await res.json();

        if (!res.ok) {
          setError("Não foi possível carregar os hábitos");
          return;
        }

        setHabits(data);
        setLoaded(true);
      } catch {
        setError(CONNECTION_ERROR);
      }
    }

    loadHabits();
  }, []);

  const handleSubmit = async (event: SubmitEvent) => {
    event.preventDefault();

    try {
      const res = await fetch("/habits", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(
          res.status === 400
            ? "Digite um nome para o hábito"
            : "Não foi possível salvar o hábito",
        );
        return;
      }

      setHabits([...habits, data]);
      setName("");
      setError("");
    } catch {
      setError(CONNECTION_ERROR);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      const res = await fetch(`/habits/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        setError("Não foi possível deletar o hábito");
        return;
      }

      setHabits(habits.filter((habit) => habit.id !== id));
      setError("");
    } catch {
      setError(CONNECTION_ERROR);
    }
  };

  const handleUpdate = async (id: number, name: string) => {
    try {
      const res = await fetch(`/habits/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(
          res.status === 400
            ? "Digite um nome válido"
            : "Não foi possível editar",
        );
        setName(name)
        return;
      }

      setHabits(habits.map((habit) => (habit.id === id ? data : habit)));
      setError("");
    } catch {
      setError(CONNECTION_ERROR);
    }
  };

  return (
    <main>
      <h1>Habits Tracker</h1>

      <section className="card">
        <form className="habit-form" onSubmit={handleSubmit}>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Novo hábito"
          />
          <button type="submit">Adicionar</button>
        </form>

        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}

        {loaded && (
          <HabitList
            habits={habits}
            onUpdate={handleUpdate}
            onDelete={handleDelete}
          />
        )}
      </section>
    </main>
  );
}
