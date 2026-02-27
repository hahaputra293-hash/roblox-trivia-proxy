// ============================================
// PROXY SERVER — deploy ke Render.com / Railway
// File: server.js
// ============================================

const express = require('express');
const fetch = require('node-fetch');
const app = express();
app.use(express.json());

// Endpoint ambil soal trivia
app.get('/trivia', async (req, res) => {
  const amount   = req.query.amount   || 10;
  const category = req.query.category || '';
  const difficulty = req.query.difficulty || 'medium';

  // Category IDs: 9=General, 15=Video Games,
  //   17=Science, 21=Sports, 23=History
  let url = `https://opentdb.com/api.php?amount=${amount}&difficulty=${difficulty}&type=multiple`;
  if (category) url += `&category=${category}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    // Proses jawaban — acak posisi jawaban betul
    const questions = data.results.map(q => {
      const answers = [...q.incorrect_answers, q.correct_answer]
        .sort(() => Math.random() - 0.5);
      return {
        question: q.question,
        answers: answers,
        correct: q.correct_answer,
        category: q.category,
        difficulty: q.difficulty
      };
    });

    res.json({ success: true, questions: questions });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.listen(3000, () => console.log('Proxy running on port 3000'));

// package.json dependencies:
// "express": "^4.18.0"
// "node-fetch": "^2.6.0"