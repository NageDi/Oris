export default function Footer() {
  return (
    <footer className="w-full pt-20 pb-10 bg-slate-50 dark:bg-slate-950 font-sans text-xs font-light tracking-wide">
      <div className="flex flex-col md:flex-row justify-between items-center px-12 border-t border-slate-200/50 dark:border-slate-800/50">
        <div className="py-10 text-center md:text-left">
          <div className="text-lg font-bold text-slate-900 dark:text-slate-50 mb-2">Oris</div>
          <p className="text-slate-400 dark:text-slate-500 max-w-xs mx-auto md:mx-0">
            Создаем премиальные цифровые решения для прогрессивного будущего.<br/><br/>
            © 2024 Oris. Все права защищены.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-8 mb-10 md:mb-0">
          <a className="text-slate-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 underline-offset-4 hover:underline transition-opacity" href="#">Конфиденциальность</a>
          <a className="text-slate-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 underline-offset-4 hover:underline transition-opacity" href="#">Условия</a>
          <a className="text-slate-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 underline-offset-4 hover:underline transition-opacity" href="#">Поддержка</a>
        </div>
        <div className="flex gap-6 py-10">
          <a className="text-slate-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-opacity" href="#">Telegram</a>
          <a className="text-slate-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-opacity" href="#">VK</a>
        </div>
      </div>
    </footer>
  );
}
