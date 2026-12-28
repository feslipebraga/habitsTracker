export type Habit = {
  id: number;
  name: string;
};

export type HabitListProps = {
  habits: Habit[];
  onUpdate: (id: number, name: string) => void;
  onDelete: (id: number) => void;
};

export type HabitItemProps = {
  habit: Habit;
  onUpdate: (id: number, name: string) => void;
  onDelete: (id: number) => void;
};