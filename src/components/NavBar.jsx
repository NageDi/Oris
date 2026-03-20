import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;
  
  const activeClass = "text-blue-700 dark:text-blue-400 font-medium";
  const inactiveClass = "font-light text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-300";

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl shadow-sm dark:shadow-none transition-all">
      <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
        <Link to="/" className="text-2xl font-semibold tracking-tighter text-slate-900 dark:text-slate-50">
          Oris
        </Link>
        <div className="hidden md:flex gap-8 items-center font-sans tracking-tight text-sm">
          <Link to="/" className={`transition-colors ${isActive('/') ? activeClass : inactiveClass}`}>Главная</Link>
          <Link to="/projects" className={`transition-colors ${isActive('/projects') ? activeClass : inactiveClass}`}>Проекты</Link>
          <Link to="/community" className={`transition-colors ${isActive('/community') ? activeClass : inactiveClass}`}>Сообщество</Link>
          <a href="#" onClick={(e) => { e.preventDefault(); alert('Страница в разработке!'); }} className={`transition-colors ${inactiveClass}`}>О нас</a>
        </div>
        <div className="flex items-center gap-4">
          <button className="material-symbols-outlined text-slate-900 dark:text-slate-50 hover:scale-95 duration-200">
            search
          </button>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden material-symbols-outlined text-slate-900 dark:text-slate-50 hover:scale-95 duration-200">
            menu
          </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-t border-slate-100 dark:border-slate-800 shadow-xl flex flex-col items-center py-6 space-y-6 md:hidden z-40">
          <Link to="/" onClick={() => setIsMenuOpen(false)} className={`text-lg w-full text-center transition-colors ${isActive('/') ? activeClass : inactiveClass}`}>Главная</Link>
          <Link to="/projects" onClick={() => setIsMenuOpen(false)} className={`text-lg w-full text-center transition-colors ${isActive('/projects') ? activeClass : inactiveClass}`}>Проекты</Link>
          <Link to="/community" onClick={() => setIsMenuOpen(false)} className={`text-lg w-full text-center transition-colors ${isActive('/community') ? activeClass : inactiveClass}`}>Сообщество</Link>
          <a href="#" onClick={(e) => { e.preventDefault(); alert('Страница в разработке!'); }} className={`text-lg w-full text-center transition-colors ${inactiveClass}`}>О нас</a>
        </div>
      )}
    </nav>
  );
}
