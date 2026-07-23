import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Hook this up to a backend /api/contact route if you want emails saved/sent
    setSent(true);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-10">
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-4">Contact Us</h1>
        <p className="text-slate-500 dark:text-slate-400 mb-6">
          Have a question about the Student LMS? Reach out to the Entudio team.
        </p>

        <div className="space-y-4 text-sm text-slate-600 dark:text-slate-300">
          <div className="flex items-center gap-3">
            <Mail size={18} className="text-indigo-600 dark:text-indigo-400" /> support@entudio.com
          </div>
          <div className="flex items-center gap-3">
            <Phone size={18} className="text-indigo-600 dark:text-indigo-400" /> +91 00000 00000
          </div>
          <div className="flex items-center gap-3">
            <MapPin size={18} className="text-indigo-600 dark:text-indigo-400" /> Tamil Nadu, India
          </div>
        </div>
      </motion.div>

      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white dark:bg-slate-800 rounded-2xl shadow p-6 space-y-4
                   border border-slate-100 dark:border-slate-700"
      >
        <input
          name="name" placeholder="Your name" onChange={handleChange} required
          className="w-full border border-slate-200 dark:border-slate-600 dark:bg-slate-700
                     dark:text-white rounded-lg p-2 focus:ring-2 focus:ring-indigo-500 outline-none"
        />
        <input
          name="email" type="email" placeholder="Your email" onChange={handleChange} required
          className="w-full border border-slate-200 dark:border-slate-600 dark:bg-slate-700
                     dark:text-white rounded-lg p-2 focus:ring-2 focus:ring-indigo-500 outline-none"
        />
        <textarea
          name="message" placeholder="Your message" rows={4} onChange={handleChange} required
          className="w-full border border-slate-200 dark:border-slate-600 dark:bg-slate-700
                     dark:text-white rounded-lg p-2 focus:ring-2 focus:ring-indigo-500 outline-none"
        />
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          type="submit"
          className="w-full bg-indigo-600 text-white rounded-lg py-2 font-medium"
        >
          Send Message
        </motion.button>
        {sent && <p className="text-green-500 text-sm">Message sent — thank you!</p>}
      </motion.form>
    </div>
  );
}

export default Contact;