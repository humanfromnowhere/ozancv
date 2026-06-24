// Veri Modelleri ve Sabitler
interface PillarItem {
    tag: string;
    title: string;
    desc: string;
    href: string;
}

const PILLARS: PillarItem[] = [
    {
        tag: '01 // ENGINE',
        title: 'AI Language Architect',
        desc: 'Training advanced large language models to master contextual nuance, reasoning, and human-like interaction at Outlier.',
        href: '/experience',
    },
    {
        tag: '02 // DESIGN',
        title: 'Educational Innovator',
        desc: 'Revolutionizing English Language Teaching at TED University through digital storytelling, interactive frameworks, and modern pedagogy.',
        href: '/education',
    },
    {
        tag: '03 // EDTECH ARCHITECTURE',
        title: 'Digital Learning Architect',
        desc: 'Blending custom 3D game engines, 5E storytelling frameworks, and Web 2.0 micro-portals to revolutionize grammar retention and learner engagement.',
        href: '/projects',
    }
];

const MARQUEE_ITEMS: string[] = ['AI Training', 'ELT Pedagogy', 'Tech Journalism', 'Software Architecture', '3D Printing', 'Hardware Analytics'];

// DOM Elemanları Yüklendiğinde Çalışacak Fonksiyon (React'teki useEffect gibi)
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. PILLARS (Grid Kartları) Oluşturma
    const pillarsContainer = document.getElementById('pillars-container');
    if (pillarsContainer) {
        pillarsContainer.innerHTML = PILLARS.map(pillar => `
            <a href="${pillar.href}" class="group relative p-10 md:p-14 lg:p-16 flex flex-col justify-between transition-all duration-700 hover:bg-white/[0.015] cursor-pointer overflow-hidden min-h-[320px]">
                <div class="absolute inset-0 opacity-0 transition-opacity duration-1000 group-hover:opacity-100 pointer-events-none" style="background: radial-gradient(circle at 50% 50%, rgba(255,255,255,0.05) 0%, transparent 80%);"></div>
                <div class="absolute top-0 left-0 right-0 h-px opacity-0 transition-opacity duration-700 group-hover:opacity-60 pointer-events-none" style="background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.15) 50%, transparent 100%);"></div>

                <div class="relative z-10 flex flex-col h-full w-full">
                    <div class="flex justify-between items-center w-full mb-10">
                        <span class="font-mono text-xs md:text-sm text-neutral-400 font-medium tracking-widest uppercase">${pillar.tag}</span>
                        <span class="text-neutral-600 opacity-0 group-hover:opacity-100 group-hover:text-white group-hover:translate-x-1.5 transition-all duration-500 text-sm">→</span>
                    </div>

                    <div class="space-y-5 flex-grow">
                        <h3 class="text-2xl md:text-3xl font-semibold tracking-[-0.02em] text-white group-hover:text-zinc-200 transition-colors duration-500">${pillar.title}</h3>
                        <p class="text-base md:text-lg text-neutral-400 leading-[1.7] font-sans tracking-[0.01em]">${pillar.desc}</p>
                    </div>
                </div>
            </a>
        `).join('');
    }

    // 2. MARQUEE (Kayan Yazı) Üçleme Döngüsü
    const marqueeContainer = document.getElementById('marquee-container');
    if (marqueeContainer) {
        // Döngüyü 3 kez tekrarlatıyoruz (React'teki [...MARQUEE_ITEMS, ...MARQUEE_ITEMS...] gibi)
        const tripleItems = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
        marqueeContainer.innerHTML = tripleItems.map(item => `
            <span class="mx-12 font-mono text-xs md:text-sm font-medium uppercase tracking-widest text-neutral-400 hover:text-white transition-colors duration-300 flex items-center gap-5">
                ${item} <span class="text-neutral-800 text-xs">//</span>
            </span>
        `).join('');
    }

    // 3. HERO ANIMATIONS (React Spring yerine Zaman Ayarlı CSS Transition tetikleme)
    const titleEl = document.getElementById('hero-title');
    const dividerEl = document.getElementById('hero-divider');
    const subEl = document.getElementById('hero-sub');

    // Başlık Animasyonu (100ms sonra)
    setTimeout(() => {
        if (titleEl) {
            titleEl.style.transitionDuration = '1000ms';
            titleEl.classList.remove('opacity-0', 'translate-y-[50px]');
            titleEl.classList.add('opacity-1', 'translate-y-0');
        }
    }, 100);

    // Çizgi Animasyonu (200ms sonra)
    setTimeout(() => {
        if (dividerEl) {
            dividerEl.style.transitionDuration = '800ms';
            dividerEl.classList.remove('opacity-0', 'translate-y-[30px]');
            dividerEl.classList.add('opacity-1', 'translate-y-0');
        }
    }, 200);

    // Alt Başlık Animasyonu (500ms sonra)
    setTimeout(() => {
        if (subEl) {
            subEl.style.transitionDuration = '800ms';
            subEl.classList.remove('opacity-0', 'translate-y-[30px]');
            subEl.classList.add('opacity-1', 'translate-y-0');
        }
    }, 500);
});