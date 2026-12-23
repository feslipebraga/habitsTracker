import express from 'express';
import {db} from './db.js';

const app = express();
const PORT = 3001;
app.use(express.json());

app.get('/habits', (req, res) => {
  const habits = db
    .prepare('SELECT * FROM habits')
    .all()
  res.json(habits)
})

app.get('/habits/:id', (req, res) => {
  const id = Number(req.params.id)
  const habit = db
    .prepare('SELECT * FROM habits WHERE id = ?')
    .get(id);
  if (!habit) {
    res.status(404).json({ error: 'habit not found'})
    return;
  }
  res.json(habit)
})

app.post('/habits', (req, res) => {
  const { name } = req.body ?? {}
  const validName = typeof name === 'string' ? name.trim() : false;
  if (!validName){
    res.status(400).json({error: "valid name required"})
    return;
  }
  const habit = db
    .prepare('INSERT INTO habits (name) VALUES (?) RETURNING *')
    .get(validName)
  res.status(201).json(habit)
})

app.put('/habits/:id', (req, res) => {
  const id = Number(req.params.id)
  const { name } = req.body ?? {}
  const validName = typeof name === 'string' ? name.trim() : false

  if (!validName) {
    res.status(400).json({error: 'valid name required'})
    return;
  }

  const isValidId = db
    .prepare("SELECT * FROM habits WHERE id = ?")
    .get(id)

  if (!isValidId) {
    res.status(400).json({error: 'habit not found'});
    return;
  }

  const habitUpdated = db
    .prepare('UPDATE habits SET name = ? WHERE id = ? RETURNING *')
    .get(validName, id)
  
  res.json(habitUpdated)
})

app.delete('/habits/:id', (req, res) => {
  const id = Number(req.params.id)
  const deleteHabit = db
    .prepare("DELETE FROM habits WHERE id = ?")
    .run(id)

  if(!deleteHabit.changes){
    res.status(404).json({error: 'habit not found'})
  }
  
  res.status(204).send()
})

app.delete('/habits', (req, res) => {
  const deleteHabits = db.prepare("DELETE FROM habits").run()
  if (!deleteHabits.changes){
    res.status(404).json({error: 'no habits found'})
  }
  res.status(204).send()
})

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.listen(PORT, () => {
console.log(`Server running on http://localhost:${PORT}`);
});