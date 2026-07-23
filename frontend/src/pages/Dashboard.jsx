// /* eslint-disable no-unused-vars */
// import { useEffect, useRef, useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { Award, Briefcase, Medal, Pencil, Lock, Sparkles } from 'lucide-react';
// import api from '../api/axios';

// /* ------------------------------------------------------------------ */
// /*  DEMO_MODE: this file renders with sample data if /profile fails    */
// /*  (e.g. previewing outside your backend). Set to false in your app, */
// /*  or just delete the DEMO_DATA fallback block in the catch clause.  */
// /* ------------------------------------------------------------------ */
// const DEMO_MODE = true;
// const DEMO_DATA = {
//   profile: { name: 'Aditi Rao', profile_level: 3, progress_percent: 62 },
//   certificates: [{ id: 1 }, { id: 2 }, { id: 3 }],
//   portfolioItems: [{ id: 1 }, { id: 2 }],
//   badges: [{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }],
// };

// const LEVEL_TITLES = [
//   'First Steps', 'Groundwork', 'Rising Builder', 'Momentum',
//   'Specialist', 'Strategist', 'Mentor Track', 'Vanguard',
// ];

// /* Aurora Glass palette, kept in one place so it's easy to retune */
// const AURORA = {
//   teal: '#5EEAD4',
//   magenta: '#E879F9',
//   violet: '#A78BFA',
//   textDim: '#A79BC9',
// };

// function TiltCard({ icon: Icon, label, value, accent }) {
//   const ref = useRef(null);
//   const [transform, setTransform] = useState('perspective(700px) rotateX(0deg) rotateY(0deg)');
//   const [hovered, setHovered] = useState(false);

//   const handleMove = (e) => {
//     const el = ref.current;
//     if (!el) return;
//     const rect = el.getBoundingClientRect();
//     const x = (e.clientX - rect.left) / rect.width - 0.5;
//     const y = (e.clientY - rect.top) / rect.height - 0.5;
//     setTransform(
//       `perspective(700px) rotateX(${(-y * 10).toFixed(2)}deg) rotateY(${(x * 10).toFixed(2)}deg) translateZ(6px)`
//     );
//   };

//   return (
//     <div
//       ref={ref}
//       onMouseMove={handleMove}
//       onMouseEnter={() => setHovered(true)}
//       onMouseLeave={() => {
//         setHovered(false);
//         setTransform('perspective(700px) rotateX(0deg) rotateY(0deg) translateZ(0px)');
//       }}
//       className="relative rounded-[20px] p-5 overflow-hidden bg-white/5 border border-white/10 backdrop-blur-xl transition-shadow"
//       style={{ transform }}
//     >
//       <div
//         className="absolute -inset-8 rounded-full blur-2xl pointer-events-none transition-opacity duration-300"
//         style={{ background: accent, opacity: hovered ? 0.28 : 0.12 }}
//       />
//       <div
//         className="relative w-9 h-9 rounded-[10px] flex items-center justify-center mb-4"
//         style={{ background: `${accent}22`, color: accent }}
//       >
//         <Icon size={18} strokeWidth={2} />
//       </div>
//       <p className="relative text-[26px] font-semibold text-[#F5F3FF] leading-none mb-1">{value}</p>
//       <p className="relative text-xs text-[#A79BC9]">{label}</p>
//     </div>
//   );
// }

// function GrowthCompass({ percent }) {
//   const [drawn, setDrawn] = useState(0);
//   const R = 15.9155;
//   const circumference = 2 * Math.PI * R;

//   useEffect(() => {
//     const t = setTimeout(() => setDrawn(percent), 200);
//     return () => clearTimeout(t);
//   }, [percent]);

//   const angle = (drawn / 100) * 360 - 90;
//   const cx = 18 + R * Math.cos((angle * Math.PI) / 180);
//   const cy = 18 + R * Math.sin((angle * Math.PI) / 180);

//   return (
//     <div className="relative w-[150px] h-[150px] mx-auto flex-shrink-0">
//       <svg
//         viewBox="0 0 36 36"
//         width="150"
//         height="150"
//         style={{ transform: 'rotate(-90deg)', display: 'block' }}
//       >
//         {/* tick marks every 25% */}
//         {[0, 25, 50, 75].map((t) => {
//           const a = (t / 100) * 360;
//           const x1 = 18 + (R + 1.5) * Math.cos((a * Math.PI) / 180);
//           const y1 = 18 + (R + 1.5) * Math.sin((a * Math.PI) / 180);
//           const x2 = 18 + (R + 3) * Math.cos((a * Math.PI) / 180);
//           const y2 = 18 + (R + 3) * Math.sin((a * Math.PI) / 180);
//           return (
//             <line key={t} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(255,255,255,0.18)" strokeWidth="0.6" />
//           );
//         })}
//         <path
//           d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
//           fill="none"
//           stroke="rgba(255,255,255,0.1)"
//           strokeWidth="2.4"
//         />
//         <path
//           d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
//           fill="none"
//           stroke="url(#auroraGradient)"
//           strokeWidth="2.4"
//           strokeLinecap="round"
//           strokeDasharray={circumference}
//           strokeDashoffset={circumference - (drawn / 100) * circumference}
//           style={{
//             transition: 'stroke-dashoffset 1.1s cubic-bezier(.22,.9,.32,1)',
//             filter: 'drop-shadow(0 0 6px rgba(94,234,212,0.45))',
//           }}
//         />
//         <defs>
//           <linearGradient id="auroraGradient" x1="0%" y1="0%" x2="100%" y2="100%">
//             <stop offset="0%" stopColor={AURORA.teal} />
//             <stop offset="100%" stopColor={AURORA.magenta} />
//           </linearGradient>
//         </defs>
//       </svg>
//       {/* ambient spark at current position */}
//       <div
//         className="absolute w-2 h-2 rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none"
//         style={{
//           left: `${(cx / 36) * 100}%`,
//           top: `${(cy / 36) * 100}%`,
//           background: AURORA.magenta,
//           boxShadow: `0 0 12px 3px ${AURORA.magenta}99`,
//         }}
//       />
//       <div className="absolute inset-0 flex flex-col items-center justify-center">
//         <span className="font-mono text-2xl font-semibold text-[#F5F3FF]">{drawn}%</span>
//         <span className="text-[10px] uppercase tracking-[0.14em] text-[#A79BC9] mt-0.5">complete</span>
//       </div>
//     </div>
//   );
// }

// function LevelPath({ current, total = 6 }) {
//   const levels = Array.from({ length: total }, (_, i) => i + 1);
//   return (
//     <div className="mt-2">
//       <p className="text-[#A79BC9] text-xs uppercase tracking-widest mb-5">Your path</p>
//       <div className="relative flex items-center justify-between">
//         <div className="absolute left-0 right-0 top-1/2 h-px bg-white/12 -translate-y-1/2" />
//         <div
//           className="absolute left-0 top-1/2 h-px -translate-y-1/2 transition-all duration-1000"
//           style={{
//             width: `${((current - 1) / (total - 1)) * 100}%`,
//             background: `linear-gradient(90deg, ${AURORA.teal}, ${AURORA.magenta})`,
//           }}
//         />
//         {levels.map((lvl) => {
//           const state = lvl < current ? 'done' : lvl === current ? 'current' : 'locked';
//           return (
//             <div key={lvl} className="relative z-10 flex flex-col items-center gap-2">
//               <div
//                 className={[
//                   'w-8 h-8 rounded-full flex items-center justify-center font-mono text-xs border transition-all',
//                   state === 'done' && 'border-transparent text-[#120F26]',
//                   state === 'current' && 'border-transparent text-[#120F26]',
//                   state === 'locked' && 'bg-white/5 border-white/12 text-[#6B6389]',
//                 ].join(' ')}
//                 style={
//                   state === 'done'
//                     ? { background: AURORA.teal }
//                     : state === 'current'
//                     ? { background: AURORA.magenta, boxShadow: `0 0 0 5px ${AURORA.magenta}29` }
//                     : undefined
//                 }
//               >
//                 {state === 'locked' ? <Lock size={12} /> : lvl}
//               </div>
//               <span
//                 className={[
//                   'text-[10px] uppercase tracking-wide hidden sm:block',
//                   state === 'locked' ? 'text-[#6B6389]' : 'text-[#A79BC9]',
//                 ].join(' ')}
//               >
//                 {LEVEL_TITLES[lvl - 1]?.split(' ')[0]}
//               </span>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

// function Dashboard() {
//   const [data, setData] = useState(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const load = async () => {
//       try {
//         const res = await api.get('/profile');
//         setData(res.data);
//       } catch (err) {
//         if (DEMO_MODE) {
//           setData(DEMO_DATA);
//         } else {
//           navigate('/login');
//         }
//       }
//     };
//     load();
//   }, [navigate]);

//   if (!data) {
//     return (
//       <div className="min-h-screen bg-[#0B0A1F] flex items-center justify-center">
//         <p className="text-[#A79BC9] font-mono text-sm tracking-wide">loading your progress…</p>
//       </div>
//     );
//   }

//   const { profile, certificates, portfolioItems, badges } = data;
//   const archetype = LEVEL_TITLES[Math.min(profile.profile_level - 1, LEVEL_TITLES.length - 1)];

//   return (
//     <div className="relative min-h-screen bg-[#0B0A1F] py-10 px-4 overflow-hidden">
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@500;600&display=swap');
//         .font-display { font-family: 'Instrument Serif', Georgia, serif; font-style: italic; }
//         .font-mono { font-family: 'IBM Plex Mono', monospace; }
//         body { font-family: 'Inter', sans-serif; }

//         @keyframes fadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
//         .fade-up { animation: fadeUp 0.6s ease-out both; }

//         @keyframes auroraDrift {
//           from { transform: translate3d(0,0,0) scale(1); }
//           to { transform: translate3d(3%, -4%, 0) scale(1.08); }
//         }
//         .aurora-bg {
//           position: fixed;
//           inset: -20%;
//           z-index: 0;
//           pointer-events: none;
//           filter: blur(70px);
//           background:
//             radial-gradient(38% 30% at 18% 12%, rgba(94,234,212,0.32), transparent 70%),
//             radial-gradient(45% 35% at 85% 8%, rgba(232,121,249,0.26), transparent 70%),
//             radial-gradient(50% 40% at 60% 92%, rgba(167,139,250,0.24), transparent 70%);
//           animation: auroraDrift 16s ease-in-out infinite alternate;
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .fade-up, .aurora-bg { animation: none !important; }
//         }
//       `}</style>

//       {/* ambient aurora background, sits behind everything */}
//       <div className="aurora-bg" />

//       <div className="relative z-10 max-w-3xl mx-auto">
//         {/* Hero */}
//         <div
//           className="fade-up rounded-[28px] bg-white/[0.045] border border-white/10 backdrop-blur-xl p-6 sm:p-8 mb-5 flex flex-col sm:flex-row items-center sm:items-start gap-8"
//         >
//           <div className="flex-1 text-center sm:text-left">
//             <p className="text-[#5EEAD4] text-[11px] uppercase tracking-[0.2em] mb-3 flex items-center justify-center sm:justify-start gap-1.5 not-italic font-sans">
//               <Sparkles size={12} /> Your progress
//             </p>
//             <h2 className="font-display text-3xl sm:text-[34px] text-[#FBFAFF] leading-tight">
//               Level {profile.profile_level}
//               <span className="text-[#A79BC9] font-normal not-italic"> · {archetype}</span>
//             </h2>
//             <p className="text-[#A79BC9] mt-2 text-sm max-w-[40ch] mx-auto sm:mx-0">
//               {profile.progress_percent}% of your profile is complete — keep building to unlock the next level.
//             </p>
//             <Link
//               to="/profile/edit"
//               className="inline-flex items-center gap-2 mt-5 text-[#120F26] font-semibold px-5 py-2.5 rounded-full text-sm hover:brightness-110 transition-all"
//               style={{ background: `linear-gradient(90deg, ${AURORA.teal}, ${AURORA.magenta})` }}
//             >
//               <Pencil size={14} /> Edit profile
//             </Link>
//           </div>
//           <GrowthCompass percent={profile.progress_percent} />
//         </div>

//         {/* Level path */}
//         <div
//           className="fade-up rounded-[28px] bg-white/[0.045] border border-white/10 backdrop-blur-xl p-6 sm:p-8 mb-5"
//           style={{ animationDelay: '80ms' }}
//         >
//           <LevelPath current={profile.profile_level} total={6} />
//         </div>

//         {/* Trophy shelf */}
//         <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 fade-up" style={{ animationDelay: '160ms' }}>
//           <TiltCard icon={Award} label="Certificates" value={certificates.length} accent={AURORA.teal} />
//           <TiltCard icon={Briefcase} label="Portfolio items" value={portfolioItems.length} accent={AURORA.magenta} />
//           <TiltCard icon={Medal} label="Badges" value={badges.length} accent={AURORA.violet} />
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Dashboard;









import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { Gamepad2, MapPin, GraduationCap, Building2 } from 'lucide-react';
import api from '../api/axios';

function AnimatedRing({ percent }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v));
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const controls = animate(count, percent, { duration: 1 });
    const unsub = rounded.on('change', (v) => setDisplay(v));
    return () => { controls.stop(); unsub(); };
  }, [percent]);

  return (
    <div className="relative w-24 h-24">
      <svg viewBox="0 0 36 36" className="w-24 h-24 -rotate-90">
        <path className="text-slate-200 dark:text-slate-700" stroke="currentColor" strokeWidth="3" fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
        <motion.path
          className="text-indigo-500" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round"
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: percent / 100 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center font-bold text-slate-800 dark:text-white">
        {display}%
      </span>
    </div>
  );
}

function Dashboard() {
  const [data, setData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get('/profile');
        setData(res.data);
      // eslint-disable-next-line no-unused-vars
      } catch (err) {
        navigate('/login');
      }
    };
    load();
  }, [navigate]);

  if (!data) return <p className="text-center mt-20 dark:text-white">Loading...</p>;

  const { profile, certificates, portfolioItems, badges } = data;

  return (
    <div className="max-w-3xl mx-auto mt-10 px-4 pb-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-800 rounded-2xl shadow p-6 mb-6 border border-slate-100 dark:border-slate-700"
      >
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <motion.h2
              key={profile.profile_level}
              initial={{ scale: 0.7 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 250 }}
              className="text-2xl font-bold text-slate-800 dark:text-white"
            >
              Level {profile.profile_level}
            </motion.h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm">Keep adding data to level up</p>

            {(profile.department || profile.college_name || profile.location) && (
              <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-500 dark:text-slate-400">
                {profile.college_name && (
                  <span className="flex items-center gap-1"><GraduationCap size={14} /> {profile.college_name}</span>
                )}
                {profile.department && (
                  <span className="flex items-center gap-1"><Building2 size={14} /> {profile.department} {profile.year_of_study && `· Year ${profile.year_of_study}`}</span>
                )}
                {profile.location && (
                  <span className="flex items-center gap-1"><MapPin size={14} /> {profile.location}</span>
                )}
              </div>
            )}
          </div>
          <AnimatedRing percent={profile.progress_percent} />
        </div>
        <Link to="/profile/edit"
              className="inline-block mt-4 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-colors">
          Edit Profile
        </Link>
      </motion.div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Certificates', value: certificates.length },
          { label: 'Portfolio Items', value: portfolioItems.length },
          { label: 'Badges', value: badges.length },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -4 }}
            className="bg-white dark:bg-slate-800 rounded-xl shadow p-4 text-center border border-slate-100 dark:border-slate-700"
          >
            <p className="text-xl font-bold text-slate-800 dark:text-white">{stat.value}</p>
            <p className="text-slate-500 dark:text-slate-400 text-sm">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        whileHover={{ scale: 1.01 }}
        className="bg-gradient-to-r from-indigo-600 to-blue-600 rounded-2xl p-6 flex items-center justify-between text-white"
      >
        <div>
          <p className="font-semibold text-lg flex items-center gap-2"><Gamepad2 size={20} /> Level-Up Quiz</p>
          <p className="text-sm text-indigo-100">Answer a quick quiz to boost your level</p>
        </div>
        <Link to="/quiz" className="bg-white text-indigo-600 font-medium px-4 py-2 rounded-lg">
          Play
        </Link>
      </motion.div>
    </div>
  );
}

export default Dashboard;