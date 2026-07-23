import { motion } from 'framer-motion';
import { Users, Target, Award } from 'lucide-react';

function About() {
  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <motion.div initial="hidden" animate="show" variants={fadeUp} className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white">
          About Entudio Group of Companies
        </h1>
        <p className="mt-3 text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
          Entudio builds practical, student-first digital tools. This Student LMS gives every
          learner a single place to build and showcase their academic and professional identity.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {[
          { icon: <Users size={26} />, title: 'Student-Centered', text: 'Designed around what students actually need to showcase.' },
          { icon: <Target size={26} />, title: 'Our Mission', text: 'Help every student track and present their growth clearly.' },
          { icon: <Award size={26} />, title: 'Recognized Growth', text: 'Progress and achievements reflected through the level system.' },
        ].map((item, i) => (
          <motion.div
            key={item.title}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ delay: i * 0.15 }}
            whileHover={{ y: -6 }}
            className="bg-white dark:bg-slate-800 rounded-2xl shadow p-6 text-center
                       border border-slate-100 dark:border-slate-700"
          >
            <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-indigo-50 dark:bg-indigo-500/10
                            text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              {item.icon}
            </div>
            <h3 className="font-semibold text-slate-800 dark:text-white mb-1">{item.title}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">{item.text}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
        className="mt-12 bg-gradient-to-br from-indigo-600 to-blue-600 text-white rounded-2xl p-8 text-center"
      >
        <p className="text-lg font-semibold">Entudio Dynamics Private Limited</p>
        <p className="text-sm text-indigo-100 mt-1">Part of the Entudio Group of Companies — Tamil Nadu, India</p>
      </motion.div>
    </div>
  );
}

export default About;