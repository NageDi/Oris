import { useNavigate } from 'react-router-dom';

export default function Community() {
  const navigate = useNavigate();

  return (
    <main className="pt-24 pb-20">
      {/* Hero */}
      <section className="px-6 md:px-12 mb-20" data-aos="fade-down">
        <div className="relative h-[600px] w-full rounded-xl overflow-hidden premium-shadow group">
          <img className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBh25NUe9sdqta30y779AMYZVRmMR-EGfZmNACYVBg8QFsr6ecycM3aDljrRn4xr57_57qXMEM-ivYjlbLSy-XwhKSX9CSLo7PTQhLzjvDBDDaYmUPG83oTld7qmQUW8mUj_Y-XCPC_wsCPrrrzsRWITtiKkQUdKfhh551DoV49ODymgDlidBi_FF2BTcmPqdDmgFnGTQpSsgyVRRFeWoID1EmXcf-PU3lxPyjKongsiu66VuipdjpHPX-IZla3YVIK_ktGcMZ7Xg" alt="Community Hero"/>
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
            <div className="glass-panel p-12 rounded-xl max-w-3xl transform transition-all duration-500">
              <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-8 leading-[1.1] text-on-surface">
                Ваши идеи формируют будущее Oris.
              </h1>
              <button onClick={() => alert('Форма вопроса откроется в модальном окне.')} className="bg-primary-container text-on-primary-container px-10 py-5 rounded-full text-lg font-semibold hover:opacity-90 transition-all hover:scale-105 active:scale-95 premium-shadow">
                Задать вопрос
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Questions Feed */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-8 mb-24">
        
        {/* Sidebar Topics */}
        <div className="md:col-span-4 space-y-8" data-aos="fade-right">
          <div className="bg-surface-container-lowest p-8 rounded-xl premium-shadow">
            <h2 className="text-xl font-bold mb-6 tracking-tight">Популярные темы</h2>
            <div className="space-y-4">
              {['architecture|Архитектура 2024|128', 'lightbulb|Новые концепты|84', 'eco|Устойчивая среда|215'].map((t) => {
                const [icon, title, count] = t.split('|');
                return (
                  <div key={title} className="flex items-center gap-4 p-4 rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors cursor-pointer group">
                    <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">{icon}</span>
                    <div>
                      <p className="text-sm font-semibold">{title}</p>
                      <p className="text-xs text-outline">{count} обсуждений</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
          
          {/* Stats Card */}
          <div className="bg-primary p-8 rounded-xl text-on-primary premium-shadow">
            <div className="text-4xl font-black mb-2">12k+</div>
            <p className="text-sm opacity-80 uppercase tracking-widest font-medium">Активных участников</p>
          </div>
        </div>
        
        {/* Questions Feed */}
        <div className="md:col-span-8 space-y-6" data-aos="fade-left">
          <div className="flex justify-between items-end mb-4">
            <h2 className="text-3xl font-bold tracking-tight">Последние вопросы</h2>
            <button className="text-primary font-medium text-sm flex items-center gap-2 hover:underline underline-offset-4">Показать все <span className="material-symbols-outlined text-sm">arrow_forward</span></button>
          </div>
          
          <div className="bg-surface-container-lowest p-8 rounded-xl premium-shadow hover:-translate-y-1 transition-all duration-300">
            <div className="flex gap-6">
              <div className="flex flex-col items-center gap-1 min-w-[60px]">
                <button className="material-symbols-outlined text-outline hover:text-primary transition-colors">expand_less</button>
                <span className="font-bold text-lg">42</span>
                <button className="material-symbols-outlined text-outline hover:text-error transition-colors">expand_more</button>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">Инженерия</span>
                  <span className="text-outline text-xs">2 часа назад • От: Алексей М.</span>
                </div>
                <h3 className="text-xl font-bold mb-3 hover:text-primary transition-colors cursor-pointer leading-tight">Какие материалы лучше всего подходят для модульных конструкций в 2024 году?</h3>
                <p className="text-on-surface-variant text-sm mb-6 leading-relaxed">Интересует опыт использования переработанных композитов в условиях северного климата. Есть ли реальные кейсы долговечности?</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community Feedback (Reviews) */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 mb-20" data-aos="fade-up">
        <div className="bg-surface-container-low rounded-xl p-12 md:p-16 premium-shadow relative overflow-hidden">
          <h2 className="text-4xl font-bold mb-12 tracking-tight">Отзывы сообщества</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-surface-container-lowest p-8 rounded-xl premium-shadow flex flex-col justify-between h-full">
              <div>
                <p className="text-on-surface italic mb-8 leading-relaxed">"Oris — это не просто платформа, это новое слово в цифровом взаимодействии. Поддержка и сообщество здесь на высочайшем уровне."</p>
              </div>
              <div className="border-t border-surface-container pt-6">
                <p className="font-bold text-sm">Анна Волкова</p>
                <p className="text-outline text-xs">Product Designer</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
