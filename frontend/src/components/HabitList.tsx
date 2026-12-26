import type { Habit } from "../types";

type HabitListProps = {
  habits: Habit[];
  onDelete: (id: number) => void;
};

const HabitList = ({ habits, onDelete }: HabitListProps) => {
  return habits.length === 0 ? (
    <p>No habits yet :(</p>
  ) : (
    <ul>
      {habits.map((habit) => (
        <li key={habit.id}>
          {habit.name}
          <button onClick={() => onDelete(habit.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
};

export default HabitList;
