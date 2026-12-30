import type { Habit } from "../types";
import HabitItem from "./HabitItem";

type HabitListProps = {
  habits: Habit[];
  onUpdate: (id: number, name: string) => void;
  onDelete: (id: number) => void;
};

const HabitList = ({ habits, onUpdate, onDelete }: HabitListProps) => {
  return habits.length === 0 ? (
    <p className="empty-message">
      Ainda não há hábitos.
      <br />Que tal criar um?
    </p>
  ) : (
    <ul className="habit-list">
      {habits.map((habit) => (
        <HabitItem
          key={habit.id}
          habit={habit}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
};

export default HabitList;
