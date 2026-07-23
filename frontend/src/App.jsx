// // import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
// // import Login from './pages/Login';
// // import Register from './pages/Register';
// // import Dashboard from './pages/Dashboard';
// // import ProfileEdit from './pages/ProfileEdit';

// // function App() {
// //   return (
// //     <BrowserRouter>
// //       <Routes>
// //         <Route path="/" element={<Navigate to="/login" />} />
// //         <Route path="/login" element={<Login />} />
// //         <Route path="/register" element={<Register />} />
// //         <Route path="/dashboard" element={<Dashboard />} />
// //         <Route path="/profile/edit" element={<ProfileEdit />} />
// //       </Routes>
// //     </BrowserRouter>
// //   );
// // }

// // export default App;


// import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
// import { ThemeProvider } from './context/ThemeContext';
// import Navbar from './components/Navbar';
// import Footer from './components/Footer';
// import Login from './pages/Login';
// import Register from './pages/Register';
// import Dashboard from './pages/Dashboard';
// import ProfileEdit from './pages/ProfileEdit';
// import About from './pages/About';
// import Contact from './pages/Contact';

// function App() {
//   return (
//     <ThemeProvider>
//       <BrowserRouter>
//         <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 transition-colors">
//           <Navbar />
//           <main className="flex-1">
//             <Routes>
//               <Route path="/" element={<Navigate to="/login" />} />
//               <Route path="/login" element={<Login />} />
//               <Route path="/register" element={<Register />} />
//               <Route path="/dashboard" element={<Dashboard />} />
//               <Route path="/profile/edit" element={<ProfileEdit />} />
//               <Route path="/about" element={<About />} />
//               <Route path="/contact" element={<Contact />} />
//             </Routes>
//           </main>
//           <Footer />
//         </div>
//       </BrowserRouter>
//     </ThemeProvider>
//   );
// }

// export default App;






import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ProfileEdit from './pages/ProfileEdit';
import Quiz from './pages/Quiz';
import About from './pages/About';
import Contact from './pages/Contact';

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 transition-colors">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Navigate to="/login" />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/profile/edit" element={<ProfileEdit />} />
              <Route path="/quiz" element={<Quiz />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;