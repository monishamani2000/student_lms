import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 dark:border-slate-700
                        bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 transition-colors">
      <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <p className="font-bold text-lg text-slate-800 dark:text-white mb-2">Entudio Group of Companies</p>
          <p className="text-sm leading-relaxed">
            A platform built by Entudio to help students showcase their profile,
            portfolio, certificates, and achievements in one place.
          </p>
        </div>

        <div>
          <p className="font-semibold text-slate-800 dark:text-white mb-2">Quick Links</p>
          <ul className="space-y-1 text-sm">
            <li><Link to="/dashboard" className="hover:text-indigo-500">Dashboard</Link></li>
            <li><Link to="/about" className="hover:text-indigo-500">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-indigo-500">Contact</Link></li>
          </ul>
        </div>

        <div>
          <p className="font-semibold text-slate-800 dark:text-white mb-2">Contact</p>
          <ul className="space-y-1 text-sm">
            <li>Entudio Dynamics Private Limited</li>
            <li>Tamil Nadu, India</li>
            <li>support@entudio.com</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-200 dark:border-slate-700 py-4 text-center text-xs">
        © {new Date().getFullYear()} Entudio Group of Companies. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;