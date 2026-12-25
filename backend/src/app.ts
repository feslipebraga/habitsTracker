import express, { ErrorRequestHandler } from "express";
import { db } from "./db.js";
import { habitSchema } from "./schemas.js";

export const app = express();
app.use(express.json());

app.get("/habits", (req, res) => {
  const habits = db.prepare("SELECT * FROM habits").all();
  res.json(habits);
});

app.get("/habits/:id", (req, res) => {
  const id = Number(req.params.id);
  const habit = db.prepare("SELECT * FROM habits WHERE id = ?").get(id);
  if (!habit) {
    res.status(404).json({ error: "habit not found" });
    return;
  }
  res.json(habit);
});

app.post("/habits", (req, res) => {
  const result = habitSchema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json({ error: "valid name required" });
    return;
  }
  const { name } = result.data;

  const habit = db
    .prepare("INSERT INTO habits (name) VALUES (?) RETURNING *")
    .get(name);

  res.status(201).json(habit);
});

app.put("/habits/:id", (req, res) => {
  const id = Number(req.params.id);
  const result = habitSchema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json({ error: "valid name required" });
    return;
  }
  const { name } = result.data;

  const updatedHabit = db
    .prepare("UPDATE habits SET name = ? WHERE id = ? RETURNING *")
    .get(name, id);

  if (!updatedHabit) {
    res.status(404).json({ error: "habit not found" });
    return;
  }

  res.json(updatedHabit);
});

app.delete("/habits/:id", (req, res) => {
  const id = Number(req.params.id);
  const deleteHabit = db.prepare("DELETE FROM habits WHERE id = ?").run(id);

  if (!deleteHabit.changes) {
    res.status(404).json({ error: "habit not found" });
    return;
  }

  res.status(204).send();
});

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.use((req, res) => {
  res.status(404).json({ error: "route not found" });
});

const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    res.status(400).json({ error: "invalid JSON" });
    return;
  }

  console.error(err);
  res.status(500).json({ error: "internal server error" });
};

app.use(errorHandler);
