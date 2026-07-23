import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {  Trophy } from 'lucide-react';
import api from '../api/axios';

function Quiz() {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selected, setSelected] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const res = await api.get('/quiz');
      setQuestions(res.data.questions);
      setLoading(false);
    };
    load();
  }, []);

  const handleSelect = (optionIndex) => {
    setSelected(optionIndex);
  };

  const handleNext = () => {
    const q = questions[current];
    const updated = { ...answers, [q.id]: selected };
    setAnswers(updated);
    setSelected(null);

    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      submitQuiz(updated);
    }
  };

  const submitQuiz = async (finalAnswers) => {
    const res = await api.post('/quiz/submit', { answers: finalAnswers });
    setResult(res.data);
  };

  if (loading) return <p className="text-center mt-20 dark:text-white">Loading quiz...</p>;

  if (result) {
    return (
      <div className="max-w-md mx-auto mt-16 px-4 text-center">
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
          className="bg-white dark:bg-slate-800 rounded-2xl shadow p-8 border border-slate-100 dark:border-slate-700"
        >
          <motion.div
            animate={{ rotate: [0, -10, 10, -10, 0] }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="w-16 h-16 mx-auto mb-4 rounded-full bg-yellow-100 dark:bg-yellow-500/20
                       flex items-center justify-center text-yellow-500"
          >
            <Trophy size={32} />
          </motion.div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Quiz Complete!</h2>
          <p className="mt-2 text-slate-500 dark:text-slate-400">
            You got <span className="font-semibold text-indigo-600">{result.correctCount}</span> / {result.total} correct
          </p>
          <p className="mt-1 text-sm text-green-500">+{result.pointsEarned} points added to your level</p>
        </motion.div>
      </div>
    );
  }

  const q = questions[current];
  const progressPct = ((current) / questions.length) * 100;

  return (
    <div className="max-w-md mx-auto mt-10 px-4">
      {/* progress dots / bar */}
      <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden mb-6">
        <motion.div
          className="h-full bg-gradient-to-r from-indigo-500 to-blue-500"
          animate={{ width: `${progressPct}%` }}
          transition={{ duration: 0.4 }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={q.id}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.3 }}
          className="bg-white dark:bg-slate-800 rounded-2xl shadow p-6 border border-slate-100 dark:border-slate-700"
        >
          <p className="text-xs font-medium text-indigo-500 mb-2">
            Question {current + 1} of {questions.length}
          </p>
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-5">{q.question}</h3>

          <div className="space-y-3">
            {q.options.map((opt, idx) => (
              <motion.button
                key={idx}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleSelect(idx)}
                className={`w-full text-left px-4 py-3 rounded-xl border transition-colors
                  ${selected === idx
                    ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300'
                    : 'border-slate-200 dark:border-slate-600 dark:text-slate-200 hover:border-indigo-300'}`}
              >
                {opt}
              </motion.button>
            ))}
          </div>

          <motion.button
            whileHover={{ scale: selected !== null ? 1.02 : 1 }}
            disabled={selected === null}
            onClick={handleNext}
            className="w-full mt-6 py-2.5 rounded-xl font-medium text-white
                       bg-gradient-to-r from-indigo-600 to-blue-600 disabled:opacity-40"
          >
            {current + 1 === questions.length ? 'Finish' : 'Next'}
          </motion.button>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default Quiz;