import express from 'express';

const app = express();
const PORT = 3001;
app.use(express.json());

type Habit = {
  id: number;
  name: string;
};

const habits: Habit[] = [];
let nextId = 1;

app.get('/habits', (req, res) => {
  res.json(habits)
})

app.get('/habits/:id', (req, res) => {
  const id = Number(req.params.id)
  const habit = habits.find(habit => habit.id === id)
  if (!habit) {
    res.status(404).json({ error: 'habit not found'})
    return;
  }
  res.json(habit)
})

app.post('/habits', (req, res) => {
  const { name } = req.body ?? {}
  if (typeof name !== 'string' || name.trim() === ''){
    res.status(400).json({error: "name is required"})
    return;
  }
  const habit = { id: nextId, name: name.trim() }
  nextId++
  habits.push(habit)
  res.status(201).json(habit)
})

app.put('/habits/:id', (req, res) => {
  const id = Number(req.params.id)
  const habit = habits.find(habit => habit.id === id)
  if (!habit) {
    res.status(404).json({ error: 'habit not found' })
    return;
  }

  const { name } = req.body ?? {}
  if (typeof name !== 'string' || name.trim() === ''){
    res.status(400).json({ error: 'name is required'})
    return;
  }

  habit.name = name.trim()
  res.json(habit)
})

app.delete('/habits/:id', (req, res) => {
  const id = Number(req.params.id)
  const index = habits.findIndex(habit => habit.id === id)
  
  if (index === -1) {
    res.status(404).json({ error: 'habit not found'})
    return;
  }

  habits.splice(index, 1)
  res.status(204).send()
})

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.listen(PORT, () => {
console.log(`Server running on http://localhost:${PORT}`);
});