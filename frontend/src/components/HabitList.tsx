import type { HabitListProps } from "../types";
import HabitItem from "./HabitItem";

const HabitList = ({ habits, onUpdate, onDelete }: HabitListProps) => {
  return habits.length === 0 ? (
    <p>No habits yet</p>
  ) : (
    <ul>
      {habits.map((habit) => (
          <HabitItem key={habit.id} habit={habit} onUpdate={onUpdate} onDelete={onDelete}/>
      ))}
    </ul>
  );
};

export default HabitList;
