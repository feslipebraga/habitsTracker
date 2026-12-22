import express from 'express';

const app = express();
const PORT = 3001;
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.get('/about', (req, res) => {
  res.json({ name: 'Habits Tracker', version: 1 })
})

app.get('/hello/:name', (req, res) => {
  const { name } = req.params;
  res.json({ message: `Hello, ${name}!` })
})

app.listen(PORT, () => {
console.log(`Server running on http://localhost:${PORT}`);
});