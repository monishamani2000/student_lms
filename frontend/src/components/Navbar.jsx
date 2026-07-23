// import { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { motion, AnimatePresence } from 'framer-motion';
// import { Sun, Moon, Menu, X } from 'lucide-react';
// import { useTheme } from '../context/ThemeContext';

// function Navbar() {
//   const [open, setOpen] = useState(false);
//   const { theme, toggleTheme } = useTheme();
//   const navigate = useNavigate();
//   const isLoggedIn = !!localStorage.getItem('token');

//   const links = [
//     { name: 'Dashboard', path: '/dashboard' },
//     { name: 'Edit Profile', path: '/profile/edit' },
//     { name: 'About', path: '/about' },
//     { name: 'Contact', path: '/contact' },
//   ];

//   const handleLogout = () => {
//     localStorage.removeItem('token');
//     localStorage.removeItem('user');
//     navigate('/login');
//   };

//   return (
//     <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/80 dark:bg-slate-900/80
//                      border-b border-slate-200 dark:border-slate-700 transition-colors">
//       <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
//         {/* Logo */}
//         <Link to="/dashboard" className="flex items-center gap-2">
//           <motion.div
//             whileHover={{ rotate: 12, scale: 1.1 }}
//             className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600
//                        flex items-center justify-center text-white font-bold"
//           >
//             E
//           </motion.div>
//           <div className="leading-tight">
//             <p className="font-bold text-slate-800 dark:text-white">Entudio</p>
//             <p className="text-[10px] text-slate-500 dark:text-slate-400 -mt-1">Student LMS</p>
//           </div>
//         </Link>

//         {/* Desktop links */}
//         <div className="hidden md:flex items-center gap-6">
//           {links.map((link) => (
//             <Link
//               key={link.path}
//               to={link.path}
//               className="relative text-sm font-medium text-slate-600 dark:text-slate-300
//                          hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors group"
//             >
//               {link.name}
//               <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-indigo-600
//                                group-hover:w-full transition-all duration-300" />
//             </Link>
//           ))}
//         </div>

//         {/* Right side controls */}
//         <div className="flex items-center gap-3">
//           <motion.button
//             whileTap={{ scale: 0.85, rotate: 180 }}
//             onClick={toggleTheme}
//             className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-yellow-300"
//             aria-label="Toggle theme"
//           >
//             {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
//           </motion.button>

//           {isLoggedIn && (
//             <button
//               onClick={handleLogout}
//               className="hidden md:block text-sm font-medium px-4 py-1.5 rounded-full
//                          bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
//             >
//               Logout
//             </button>
//           )}

//           {/* Mobile menu toggle */}
//           <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
//             {open ? <X size={22} /> : <Menu size={22} />}
//           </button>
//         </div>
//       </div>

//       {/* Mobile menu */}
//       <AnimatePresence>
//         {open && (
//           <motion.div
//             initial={{ height: 0, opacity: 0 }}
//             animate={{ height: 'auto', opacity: 1 }}
//             exit={{ height: 0, opacity: 0 }}
//             className="md:hidden overflow-hidden bg-white dark:bg-slate-900 border-t
//                        border-slate-200 dark:border-slate-700"
//           >
//             <div className="flex flex-col p-4 gap-3">
//               {links.map((link) => (
//                 <Link key={link.path} to={link.path} onClick={() => setOpen(false)}
//                       className="text-slate-700 dark:text-slate-200 font-medium">
//                   {link.name}
//                 </Link>
//               ))}
//               {isLoggedIn && (
//                 <button onClick={handleLogout} className="text-left text-red-500 font-medium">
//                   Logout
//                 </button>
//               )}
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </nav>
//   );
// }

// export default Navbar;









import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

function Navbar() {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem('token');

  const links = [
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Edit Profile', path: '/profile/edit' },
    { name: 'Quiz', path: '/quiz' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/80 dark:bg-slate-900/80
                     border-b border-slate-200 dark:border-slate-700 transition-colors">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
        {/* Logo */}
        <Link to="/dashboard" className="flex items-center gap-2">
          <motion.div
            whileHover={{ rotate: 12, scale: 1.1 }}
            className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600
                       flex items-center justify-center text-white font-bold"
          >
            E
          </motion.div>
          <div className="leading-tight">
            <p className="font-bold text-slate-800 dark:text-white">Entudio</p>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 -mt-1">Student LMS</p>
          </div>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="relative text-sm font-medium text-slate-600 dark:text-slate-300
                         hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors group"
            >
              {link.name}
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-indigo-600
                               group-hover:w-full transition-all duration-300" />
            </Link>
          ))}
        </div>

        {/* Right side controls */}
        <div className="flex items-center gap-3">
          <motion.button
            whileTap={{ scale: 0.85, rotate: 180 }}
            onClick={toggleTheme}
            className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-yellow-300"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </motion.button>

          {isLoggedIn && (
            <button
              onClick={handleLogout}
              className="hidden md:block text-sm font-medium px-4 py-1.5 rounded-full
                         bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
            >
              Logout
            </button>
          )}

          {/* Mobile menu toggle */}
          <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-white dark:bg-slate-900 border-t
                       border-slate-200 dark:border-slate-700"
          >
            <div className="flex flex-col p-4 gap-3">
              {links.map((link) => (
                <Link key={link.path} to={link.path} onClick={() => setOpen(false)}
                      className="text-slate-700 dark:text-slate-200 font-medium">
                  {link.name}
                </Link>
              ))}
              {isLoggedIn && (
                <button onClick={handleLogout} className="text-left text-red-500 font-medium">
                  Logout
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default Navbar;