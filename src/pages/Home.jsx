import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="relative px-6 md:px-12 py-12 md:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto" data-aos="fade-up">
          <div className="relative aspect-[21/9] w-full overflow-hidden rounded-xl bg-slate-200 group">
            <img 
              alt="Neural Network Visualization" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdtOQB_-MGPabIp542AQzjBrE793DN3xkfSM6uzRpiLJ7qs0EMLinuZlNF-i2m4v5BClgaCbO-wPZ2l5AiParIHDepq8O4cZedl8LrBhko9q2EntDFxNDdENefn31rITvQnUcoLLHKaJ9gw2BKKoGWavFxU_NTpeWITcIDz6JtTzryA5YAKLXOXnL_bXnvikIVOcmesSsSyNPFkSZBvC7P5xg6FL-4ClEdXSBmfos7PgnEMd6ReNSXRFmY__NiE3dYEnEDlCE7tA"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-8 md:p-16 max-w-3xl">
              <div className="inline-block px-3 py-1 mb-6 rounded-full bg-primary-container/20 backdrop-blur-md border border-white/10 text-white text-xs font-medium tracking-widest uppercase">
                  Главное сегодня
              </div>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-6 leading-[0.9]">
                  Новости ИИ.
              </h1>
              <p className="text-lg md:text-xl text-white/80 font-light leading-relaxed mb-8 max-w-xl">
                  Исследуем горизонты генеративных моделей и технологические прорывы, которые меняют мир прямо сейчас.
              </p>
              <button 
                onClick={() => navigate('/community')} 
                className="px-8 py-4 bg-white text-slate-900 rounded-full font-medium hover:bg-slate-100 hover:shadow-lg hover:-translate-y-1 transition-all active:scale-95 duration-300">
                  Читать подробнее
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid Section: Latest Breakthroughs */}
      <section className="px-6 md:px-12 py-20 bg-surface-container-low">
        <div className="max-w-7xl mx-auto" data-aos="fade-up" data-aos-delay="100">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <span className="text-primary font-semibold tracking-widest uppercase text-[10px] mb-2 block">Кураторский выбор</span>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-on-surface">Технологические прорывы</h2>
            </div>
            <p className="text-outline max-w-md font-light leading-relaxed">
              Анализ ключевых событий в индустрии: от архитектурных изменений в LLM до внедрения ИИ в фундаментальную науку.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-8 group relative overflow-hidden rounded-lg bg-surface-container-lowest transition-all hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-1 duration-300">
              <div className="aspect-video overflow-hidden">
                <img 
                  alt="AI in Medicine" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD81mcpP-jKy3XWIJCbPULN2KaV6YKBei_bs0oJO3CpsiBtR4hb9JcqYNG6OTC3xz417r382RWwbwT0uhGMIJ8JdGjaLl9bo3s7Qa-ZNAYuwmu7Tq_59FEY8T0vsCP7A_bbresQ-KDr6ADHNQhm48zJDpXZ0MwphDHdPlcYxnJEpoB7UiIjPQ8CwbUbgnXDyX-ekm3gvbUKzpmSKA99Dq663T7wRSVqDoTPQ_q8GEfhobAf_KGowRfNl9xYn6OnKkLXUSD9GXop1g"
                />
              </div>
              <div className="p-8 md:p-10">
                <span className="text-primary text-xs font-bold tracking-widest uppercase mb-4 block">Медицина</span>
                <h3 className="text-3xl font-bold tracking-tight mb-4 group-hover:text-primary transition-colors">ИИ ускоряет поиск лекарств от редких заболеваний на десятилетия</h3>
                <p className="text-outline font-light leading-relaxed mb-6">Новые модели AlphaFold 3 открывают беспрецедентные возможности для предсказания взаимодействий белков, меняя подход к современной фармакологии.</p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-200"></div>
                  <div>
                    <div className="text-sm font-semibold">Александр Волков</div>
                    <div className="text-xs text-outline">8 мин. чтения</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="md:col-span-4 flex flex-col gap-6">
              <div 
                onClick={() => navigate('/community')} 
                className="flex-1 p-8 rounded-lg bg-primary-container text-white group cursor-pointer hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-1 transition-all duration-300">
                <span className="text-white/60 text-[10px] font-bold tracking-widest uppercase mb-6 block">Генеративные модели</span>
                <h3 className="text-2xl font-bold tracking-tight leading-snug mb-4">Будущее видеогенерации: Реализм, который невозможно отличить</h3>
                <div className="mt-auto flex justify-end">
                  <span className="material-symbols-outlined text-4xl group-hover:translate-x-2 transition-transform">arrow_forward</span>
                </div>
              </div>
              <div 
                onClick={() => navigate('/community')} 
                className="flex-1 p-8 rounded-lg bg-surface-container-lowest border border-outline-variant/10 group cursor-pointer hover:border-primary/20 transition-all">
                <span className="text-primary text-[10px] font-bold tracking-widest uppercase mb-6 block">Этика ИИ</span>
                <h3 className="text-2xl font-bold tracking-tight leading-snug text-on-surface">Правовое регулирование: Евросоюз принимает «Акт об ИИ»</h3>
                <div className="mt-4 text-outline text-sm font-light italic">— Что это значит для разработчиков?</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Horizontal News Feed */}
      <section className="px-6 md:px-12 py-24">
        <div className="max-w-7xl mx-auto" data-aos="fade-up" data-aos-delay="200">
          <div className="mb-12 border-b border-surface-container pb-8">
            <h2 className="text-2xl font-bold tracking-tight">Свежие публикации</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {[
              {
                date: "14 Октября, 2024",
                title: "Робототехника и ИИ: Как мультимодальные модели обучают машины ходить",
                desc: "Переход от жесткого программирования к обучению на основе визуальных данных.",
                img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAopMlgDgMRLe2rJwxryA_du7n3ZqsfulOMR9U3C2-yNq1QH-EvNIZzoQp4skrIKsbzO7lQ-q3cKLEJWYIR7u1sgj3VBWGgHkn8oZZj25HxLH64LHHB10g_ZakR62twitel0aKxe7TxFUCdeK41dYKDJuEPKe0oJ9vTSitvcD-dphd2seRaw0rqRNqp25P6Hw29xWBmyym53WSdbynVhaYBOtABD_QX6uarQv2t6NTgbeHnCr4GB4LUfwXmMZP_20qnl-b2G6BB7Q"
              },
              {
                date: "12 Октября, 2024",
                title: "Кодинг без кода: Трансформация профессии разработчика в 2024 году",
                desc: "Почему архитектурное мышление становится важнее знания синтаксиса.",
                img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB5k1EzsYZAXxIS1HGn20RncbNDVpaoPzkGknSdAKMAyNREkfqIs7vW-e8ArwgnJPokg8y3nbft3QiIOwLtskrpD0cUVQVpE0gE3FtGdRV2Q_1csxM__5Uj5p8mBBK0jhOq7p8tgkG33BqsgEMDxR1Y8DBlhiPXYZbpJWxcyTCsTAQ-qCjHfBdiQ5w_F6tTY3kjnL2EIl76UM3fNSkSXH5gR95DDKJ4KOcICNnkPw3f7RRZosVq8RWmbUCeuLogJIj61sGmN0MTkg"
              },
              {
                date: "10 Октября, 2024",
                title: "Искусство запроса: Как промпт-инжиниринг стал новой формой литературы",
                desc: "Анализ того, как человеческий язык управляет сложнейшими алгоритмами.",
                img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDqAKkRoChaUWDEA086ChwlmC2lwHBpxowwmNh9-zIJLXyDnezaLc1j0yF447uqWaCdfw1YApbA1OterOazsAqEMdYThZhpkBQ9attaU5NN2Nd6yAq0e9NCd1RctC0QCyEg4oyQ94VL5JHc9bDzMTNe55noXEmhtwVH2Nt9mucMh5rFJ4VWAp9QaT27dxul8PKL7DoOcswhMB04KQluls-EP51YUWSSs5yg8zi_1ijpDy1HDlRUm6OCnyl8S11uBu3g6oPNPCE55w"
              }
            ].map((feed, idx) => (
              <article key={idx} onClick={() => navigate('/community')} className="group cursor-pointer hover:-translate-y-2 transition-transform duration-300">
                <div className="aspect-[4/3] rounded-lg overflow-hidden bg-slate-100 mb-6">
                  <img alt={feed.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src={feed.img}/>
                </div>
                <span className="text-outline text-xs font-medium mb-3 block">{feed.date}</span>
                <h4 className="text-xl font-bold leading-tight mb-3 group-hover:text-primary transition-colors">{feed.title}</h4>
                <p className="text-on-surface-variant text-sm font-light line-clamp-2">{feed.desc}</p>
              </article>
            ))}
          </div>
          <div className="mt-16 flex justify-center">
            <button 
              onClick={() => navigate('/community')} 
              className="px-10 py-4 rounded-full border border-outline-variant text-sm font-medium hover:bg-surface-container-high transition-colors">
                Показать все новости
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="px-6 md:px-12 py-24 bg-surface-container-highest/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold tracking-tight mb-6">Будьте в курсе будущего</h2>
          <p className="text-outline mb-10 text-lg font-light">Еженедельный дайджест самых важных событий в мире ИИ. Без спама.</p>
          <form className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto" onSubmit={e => e.preventDefault()}>
            <input className="flex-1 px-6 py-4 rounded-full bg-surface-container border-none focus:ring-2 focus:ring-primary transition-all text-on-surface" placeholder="Ваш e-mail" type="email"/>
            <button className="px-8 py-4 bg-slate-900 text-white rounded-full font-medium hover:bg-slate-800 transition-all" type="submit">Подписаться</button>
          </form>
        </div>
      </section>

      {/* FAB */}
      <button onClick={() => navigate('/community')} className="fixed bottom-8 right-8 w-14 h-14 bg-primary-container text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 hover:-translate-y-1 transition-transform active:scale-95 backdrop-blur-xl border border-white/20 z-50">
        <span className="material-symbols-outlined">edit</span>
      </button>
    </main>
  );
}
