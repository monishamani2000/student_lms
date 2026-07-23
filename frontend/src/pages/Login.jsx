import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Lock, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import api from '../api/axios';

function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await api.post('/auth/login', form);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="min-h-[90vh] flex items-center justify-center px-4
                     bg-gradient-to-br from-violet-200 via-pink-100 to-sky-200
                     dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950 relative overflow-hidden">

      {/* decorative floating blobs */}
      <motion.div
        animate={{ y: [0, -18, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-10 left-10 w-24 h-24 rounded-full bg-purple-300/50 dark:bg-indigo-500/20 blur-xl"
      />
      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-10 right-10 w-32 h-32 rounded-full bg-pink-300/50 dark:bg-blue-500/20 blur-xl"
      />

      {/* floating icon badges, echoing the reference illustration */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ delay: 0.2, type: 'spring' }}
        className="absolute top-16 left-1/4 w-12 h-12 rounded-2xl bg-white/80 dark:bg-slate-800/80
                   shadow-lg flex items-center justify-center text-violet-500"
      >
        <User size={22} />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.5, rotate: 20 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ delay: 0.4, type: 'spring' }}
        className="absolute top-20 right-1/4 w-12 h-12 rounded-2xl bg-white/80 dark:bg-slate-800/80
                   shadow-lg flex items-center justify-center text-indigo-500"
      >
        <Lock size={22} />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6, type: 'spring' }}
        className="absolute top-6 right-1/3 w-10 h-10 rounded-full bg-emerald-400 text-white
                   shadow-lg flex items-center justify-center"
      >
        <ShieldCheck size={18} />
      </motion.div>

      {/* login card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-sm bg-white/90 dark:bg-slate-800/90 backdrop-blur-xl
                   rounded-3xl shadow-2xl p-8 mt-24 border border-white/60 dark:border-slate-700"
      >
        <h1 className="text-2xl font-bold text-center text-slate-800 dark:text-white">Welcome Back!</h1>
        <p className="text-center text-sm text-slate-500 dark:text-slate-400 mb-6">Login to continue</p>

        {error && <p className="text-red-500 text-sm text-center mb-3">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex items-center gap-2 border border-slate-200 dark:border-slate-600
                          dark:bg-slate-700 rounded-xl px-3 py-2.5 focus-within:ring-2 focus-within:ring-indigo-400">
            <User size={18} className="text-slate-400" />
            <input
              name="email" placeholder="Username / Email" onChange={handleChange} required
              className="w-full bg-transparent outline-none text-sm dark:text-white"
            />
          </div>

          <div className="flex items-center gap-2 border border-slate-200 dark:border-slate-600
                          dark:bg-slate-700 rounded-xl px-3 py-2.5 focus-within:ring-2 focus-within:ring-indigo-400">
            <Lock size={18} className="text-slate-400" />
            <input
              name="password" type={showPw ? 'text' : 'password'} placeholder="Password"
              onChange={handleChange} required
              className="w-full bg-transparent outline-none text-sm dark:text-white"
            />
            <button type="button" onClick={() => setShowPw(!showPw)} className="text-slate-400">
              {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <div className="text-right">
            <a href="#" className="text-xs text-indigo-500 hover:underline">Forgot Password?</a>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="w-full py-2.5 rounded-xl font-medium text-white
                       bg-gradient-to-r from-violet-500 to-indigo-500 shadow-lg"
          >
            Login
          </motion.button>
        </form>

        <div className="flex items-center gap-3 my-5">
          <div className="h-px flex-1 bg-slate-200 dark:bg-slate-600" />
          <p className="text-xs text-slate-400">or continue with</p>
          <div className="h-px flex-1 bg-slate-200 dark:bg-slate-600" />
        </div>

        <div className="flex justify-center gap-4">
          {['G', '', 'f'].map((label, i) => (
            <motion.button
              key={i}
              whileHover={{ scale: 1.1, y: -2 }}
              type="button"
              className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center
                         justify-center text-slate-600 dark:text-slate-200 font-semibold shadow"
            >
              {label || 'A'}
            </motion.button>
          ))}
        </div>

        <p className="text-center text-sm text-slate-500 dark:text-slate-400 mt-6">
          Don't have an account?{' '}
          <Link to="/register" className="text-indigo-600 font-medium">Sign Up</Link>
        </p>
      </motion.div>
    </div>
  );
}

export default Login;