import { useNavigate } from 'react-router-dom';

export default function Projects() {
  const navigate = useNavigate();

  return (
    <main className="space-y-4 pt-32 pb-20">
      <header className="px-6 text-center mb-10">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-on-surface mb-6">Проекты.</h1>
          <p className="text-xl md:text-2xl font-light text-on-surface-variant leading-relaxed opacity-80">
            Исследуйте будущее через призму наших технологий. 
          </p>
        </div>
      </header>

      {/* Project Alpha */}
      <section className="relative w-full min-h-[921px] flex flex-col items-center justify-center px-6 py-20 bg-surface-container-lowest">
        <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1" data-aos="fade-right">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary-container/10 text-primary font-medium text-xs mb-6">НОВОЕ</span>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">Alpha</h2>
            <p className="text-lg text-on-surface-variant mb-10 leading-relaxed font-light">
              Интеллектуальная система управления пространством, объединяющая архитектурную эстетику с передовым ИИ.
            </p>
            <div className="flex flex-wrap gap-4">
              <button onClick={() => navigate('/community')} className="px-8 py-3 bg-primary-container text-on-primary rounded-full font-medium hover:opacity-90 transition-opacity">Подробнее</button>
              <button onClick={() => navigate('/community')} className="px-8 py-3 border border-outline-variant text-primary rounded-full font-medium hover:bg-surface-container transition-colors">Посмотреть демо</button>
            </div>
          </div>
          <div className="order-1 md:order-2" data-aos="fade-left">
            <div className="aspect-square md:aspect-auto md:h-[600px] w-full bg-surface-container rounded-xl overflow-hidden shadow-2xl">
              <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEtfygdQaf276TtjLnyZLnVkrmj4cf8CMnrd_QMp3XrOaFbI6t8vI_TVwrhdwlMXNNBH_TtVzDFpe2mm2sSlLU0eoL06V10djvM5vpPwr_zkH79YycpFysfXFmrifMSuL8bJynZGp4Uymi-bbFICD-F43crwAP4YJ9S5w87VyGFoWPeIqE_mbkjbwB4NOrWhHIq82p_WbiD2I4C7Ho-KfKWVtl01H7p-wlTknpE2XulLVecpfnjjyl40eH8tn3EiKdxCniZfZbBA" alt="Project Alpha"/>
            </div>
          </div>
        </div>
      </section>

      {/* Project Beta */}
      <section className="w-full min-h-[921px] flex flex-col items-center justify-center px-6 py-20 bg-surface-container-low">
        <div className="max-w-6xl w-full">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">Beta</h2>
            <p className="text-lg text-on-surface-variant max-w-2xl mx-auto font-light leading-relaxed">
              Визуализация данных нового поколения. Бесшовный интерфейс для анализа сложнейших экосистем.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <button onClick={() => navigate('/community')} className="px-8 py-3 bg-on-surface text-surface rounded-full font-medium transition-opacity">Купить</button>
              <button onClick={() => navigate('/community')} className="px-8 py-3 text-primary font-medium flex items-center gap-1 group">
                Узнать больше <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward_ios</span>
              </button>
            </div>
          </div>
          <div className="relative w-full aspect-video bg-white rounded-xl shadow-xl overflow-hidden group" data-aos="zoom-in">
            <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuATMThNRNkNXp0S9DjgonMCA39WsM8kHzQCpU6nQ36RUDdW4wuxgqcPDrHwFJXRxvxt9c3QlUrP9OQjgHZI5Z2qAXwqx--Q3zs_Nd1mcLyY49hmuB0hDADhRS65KDVRmRz8bc5CFWMb1vcP5AgC-b_dQeTtNBwgxtVAJT0w5-n7QFaHf-mWAeW2GHRgEYz2k9qY8IkL2JFo5g5Q6MmA_fDsXOYj8iRYMduAARzk1R4Ljk305SSBPflaJcHsyAHM_Ltg365nNP4Ldg" alt="Project Beta"/>
          </div>
        </div>
      </section>

      {/* Premium Contact Block */}
      <section className="px-6 py-40 bg-surface-container-lowest text-center">
        <div className="max-w-2xl mx-auto" data-aos="fade-up">
          <h2 className="text-4xl font-bold mb-8 tracking-tight">Готовы к новому опыту?</h2>
          <p className="text-on-surface-variant font-light mb-10 text-lg">Свяжитесь с нашими кураторами, чтобы получить ранний доступ к будущим разработкам.</p>
          <button 
            onClick={() => navigate('/community')} 
            className="inline-flex items-center justify-center px-12 py-5 bg-on-surface text-surface rounded-full text-lg font-medium hover:bg-slate-800 transition-colors">
            Связаться с нами
          </button>
        </div>
      </section>
    </main>
  );
}
