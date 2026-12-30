import { useState, type SubmitEvent } from "react";
import type { Habit } from "../types";

type HabitItemProps = {
  habit: Habit;
  onUpdate: (id: number, name: string) => void;
  onDelete: (id: number) => void;
};

const HabitItem = ({ habit, onUpdate, onDelete }: HabitItemProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(habit.name);

  const handleSubmit = (event: SubmitEvent) => {
    event.preventDefault();
    onUpdate(habit.id, name);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <li className="habit-item">
        <form className="edit-form" onSubmit={handleSubmit}>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Editar hábito"
            autoFocus
          />
          <button type="submit">Salvar</button>
          <button type="button" onClick={() => setIsEditing(false)}>
            Cancelar
          </button>
        </form>
      </li>
    );
  }

  const startEditing = () => {
    setName(habit.name);
    setIsEditing(true);
  };

  return (
    <li className="habit-item">
      <span>{habit.name}</span>
      <button onClick={startEditing}>Editar</button>
      <button onClick={() => onDelete(habit.id)}>Deletar</button>
    </li>
  );
};

export default HabitItem;
