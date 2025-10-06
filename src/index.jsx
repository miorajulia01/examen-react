const express = require('express');
const cors = require('cors');
const questions = require('./questions');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/questions', (req, res) => {
  res.json(questions.map(({ correctAnswer, ...rest }) => rest)); 
});

app.post('/answer', (req, res) => {
  const { id, answer } = req.body;
  const question = questions.find(q => q.id === id);
  if (!question) 
    return res.status(404).json({ error: "Question not found" });

  res.json({ correct: question.correctAnswer === answer });
});

app.listen(3001, () => {
  console.log('Backend running on http://localhost:3001');
});
