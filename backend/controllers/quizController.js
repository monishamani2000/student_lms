const db = require('../config/db');

// Static sample quiz — swap with a `quizzes`/`questions` table later if you want it dynamic
const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: 'What does "LMS" stand for?',
    options: ['Learning Management System', 'Local Media Server', 'Live Meeting Software', 'Login Management Service'],
    answer: 0,
  },
  {
    id: 2,
    question: 'Which language runs in the browser to build UI here?',
    options: ['Python', 'React (JavaScript)', 'PHP', 'C++'],
    answer: 1,
  },
  {
    id: 3,
    question: 'Which database is used in this project?',
    options: ['MongoDB', 'SQLite', 'MySQL', 'Firebase'],
    answer: 2,
  },
  {
    id: 4,
    question: 'What increases your profile Level here?',
    options: ['Random chance', 'Completing profile, portfolio & quizzes', 'App usage time', 'Number of logins'],
    answer: 1,
  },
];

// GET /api/quiz -> send questions WITHOUT the answer key
exports.getQuiz = (req, res) => {
  const questions = QUIZ_QUESTIONS.map(({ id, question, options }) => ({ id, question, options }));
  res.json({ questions });
};

// POST /api/quiz/submit -> body: { answers: { [questionId]: selectedOptionIndex } }
exports.submitQuiz = async (req, res) => {
  try {
    const userId = req.userId;
    const { answers } = req.body;

    let correctCount = 0;
    QUIZ_QUESTIONS.forEach((q) => {
      if (answers[q.id] === q.answer) correctCount += 1;
    });

    const pointsEarned = correctCount * 5; // 5 points per correct answer

    // add to existing quiz_score (capped later in the level calculation)
    await db.query(
      'UPDATE profiles SET quiz_score = quiz_score + ? WHERE user_id = ?',
      [pointsEarned, userId]
    );

    res.json({
      message: 'Quiz submitted',
      correctCount,
      total: QUIZ_QUESTIONS.length,
      pointsEarned,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};