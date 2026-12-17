const iconSvg = {
    risk: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M32 5 8 15v16c0 15 10 24 24 29 14-5 24-14 24-29V15L32 5Z"/><path d="M32 20v17M32 46v1"/></svg>',
    gundem: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="12" width="50" height="45" rx="5"/><path d="M20 5v14M44 5v14M8 26h48M20 36h5M32 36h5M44 36h2M20 46h5M32 46h5"/></svg>',
    rehber: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 10c13-5 22-1 27 4v43c-7-6-16-9-27-5V10ZM59 10c-13-5-22-1-27 4v43c7-6 16-9 27-5V10Z"/></svg>',
    icgoruler: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M7 54V35h10v19M27 54V25h10v29M47 54V12h10v42M4 58h56M8 26l15-11 11 5 22-15"/></svg>'
};

const image = (id, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;
const article = (title, category, date, read, photo, views = '') => ({ title, category, date, read, photo: image(photo, 600), views });

const categories = {
    risk: {
        title: 'Risk ve Hata Serisi',
        heroTitle: 'İK Radar – Risk ve Hata Serisi',
        description: 'İşletmelerde sık karşılaşılan İK hataları, olası riskler, hukuki ve operasyonel sonuçlar ile pratik çözüm önerileri.',
        heroImage: image('photo-1497366754035-f200968a6e72', 1800),
        resourceTitle: 'İK Bültenine Abone Ol',
        resourceDescription: 'Güncel içerikler ve yeni analizler e-posta kutunuza gelsin.',
        featured: article('İşe Alım Sürecinde Yapılan 5 Kritik Hata ve Çözüm Önerileri', 'Öne Çıkan Yazı', '15 Kasım 2026', '8 dk okuma', 'photo-1551836022-d5d88e9218df'),
        articles: [
            article('Yıllık İzin Uygulamalarında En Sık Yapılan Hatalar', 'İzin ve Çalışma Süreleri', '12 Kasım 2026', '6 dk okuma', 'photo-1506784983877-45594efa4cbe'),
            article('Bordro Süreçlerinde Karşılaşılan 7 Risk', 'Ücret ve Bordro', '10 Kasım 2026', '7 dk okuma', 'photo-1554224155-6726b3ff858f'),
            article('İSG Uygulamalarında Gözden Kaçan Kritik Noktalar', 'İSG', '7 Kasım 2026', '6 dk okuma', 'photo-1504307651254-35680f356dfd'),
            article('İşten Ayrılış Süreçlerinde Yapılan Hatalar ve Sonuçları', 'İşten Ayrılış', '5 Kasım 2026', '5 dk okuma', 'photo-1450101499163-c8848c66ca85')
        ]
    },
    gundem: {
        title: 'Güncel İK Gündemi',
        heroTitle: 'Güncel İK Gündemi',
        description: 'İnsan kaynakları dünyasındaki güncel gelişmeler, trendler, araştırmalar ve sektör uygulamaları.',
        heroImage: image('photo-1497366216548-37526070297c', 1800),
        resourceTitle: 'İK Bültenine Abone Ol',
        resourceDescription: 'Güncel içerikler, analizler ve yeni trendler e-posta kutunuzda.',
        featured: article('2026’da İK Teknolojilerinde Öne Çıkan 5 Trend', 'Güncel Gelişme', '16 Kasım 2026', '7 dk okuma', 'photo-1552664730-d307ca884978'),
        filters: ['Tümü', 'Trendler', 'Araştırmalar', 'Uygulamalar', 'Çalışan Deneyimi', 'İK Teknolojileri'],
        articles: [
            article('Çalışan Bağlılığını Artıran Yeni Nesil Uygulamalar', 'Çalışan Deneyimi', '14 Kasım 2026', '6 dk okuma', 'photo-1521737711867-e3b97375f902', '1,2B'),
            article('2026 Ücret Trendleri: Şirketler Nasıl Hazırlanmalı?', 'Ücret ve Yan Haklar', '12 Kasım 2026', '7 dk okuma', 'photo-1554224155-6726b3ff858f', '985'),
            article('İK’da Yapay Zeka Kullanımı: Fırsatlar ve Dikkat Edilmesi Gerekenler', 'İK Teknolojileri', '10 Kasım 2026', '8 dk okuma', 'photo-1677442136019-21780ecad995', '1,5B')
        ],
        trending: ['Esnek Çalışma Modelleri Kalıcı Hale Geliyor mu?', 'İK’da Veri Odaklı Yönetim Neden Önemli?', 'Mavi Yaka İK Uygulamalarında Yeni Yaklaşımlar']
    },
    rehber: {
        title: 'İK Rehberi',
        heroTitle: 'İK Rehberi',
        description: 'İnsan kaynakları süreçlerini adım adım anlatan, uygulanabilir kılavuzlar, kontrol listeleri ve pratik dokümanlar.',
        heroImage: image('photo-1497366216548-37526070297c', 1800),
        resourceTitle: 'Ücretsiz İK Dokümanları',
        resourceDescription: 'Şablonlar, listeler ve formları hemen indirin.',
        featured: article('Performans Yönetimi Rehberi', 'Öne Çıkan Rehber', '15 Kasım 2026', '10 dk okuma', 'photo-1454165804606-c3d57bc86b40'),
        guideCategories: ['İşe Alım Rehberi', 'Özlük İşlemleri', 'Ücret ve Yan Haklar', 'İzin ve Puantaj', 'Performans Yönetimi', 'İSG ve Çevre'],
        articles: [
            article('İşe Alım Süreci Adım Adım Nasıl Yönetilir?', 'İşe Alım', '14 Kasım 2026', '8 dk okuma', 'photo-1521737711867-e3b97375f902'),
            article('Yıllık İzin Uygulamaları: Mevzuat ve Pratik Örnekler', 'İzin ve Puantaj', '12 Kasım 2026', '6 dk okuma', 'photo-1506784983877-45594efa4cbe'),
            article('Bordro Sürecinde Dikkat Edilmesi Gerekenler', 'Ücret ve Bordro', '10 Kasım 2026', '7 dk okuma', 'photo-1554224155-6726b3ff858f')
        ]
    },
    icgoruler: {
        title: 'C Level İçgörüleri',
        heroTitle: 'C Level İçgörüleri',
        description: 'İş dünyası, İnsan Kaynakları ve kurumsal yönetim alanlarında uzman analizleri, trendleri ve dönüşüm öngörülerini keşfedin.',
        heroImage: image('photo-1497366754035-f200968a6e72', 1800),
        resourceTitle: 'Ücretsiz Kaynaklar',
        resourceDescription: 'İş dünyasına değer katan rehber, kontrol listesi ve şablonlara ücretsiz erişin.',
        featured: article('2027’de Şirketleri Bekleyen 5 Kritik Dönüşüm', 'Strateji & Yönetim', '15 Kasım 2026', '8 dk okuma', 'photo-1528819622765-d6bcf132f793'),
        articles: [
            article('İK’da 2027 Trendleri: Öne Çıkan 7 Başlık', 'Trendler', '14 Kasım 2026', '6 dk okuma', 'photo-1551288049-bebda4e38f71'),
            article('Liderlikte Yeni Dönem: Yetkinlik, Esneklik, Etki', 'Liderlik', '11 Kasım 2026', '5 dk okuma', 'photo-1521737711867-e3b97375f902'),
            article('Sürdürülebilir Büyümede İK’nın Stratejik Rolü', 'Sürdürülebilirlik', '7 Kasım 2026', '7 dk okuma', 'photo-1470071459604-3b5ec3a7fe05')
        ],
        trending: [
            'İK’da Yapay Zekâ: Fırsatlar, Riskler ve Doğru Adımlar',
            'Yetenek Yönetiminde Yeni Yaklaşımlar',
            'KOBİ’lerde Kurumsallaşma: Nereden Başlamalı?',
            'İş Dünyasında Mevzuat Değişikliklerinin Etkisi'
        ]
    }
};

const categoryKey = new URLSearchParams(window.location.search).get('kategori') || 'risk';
const category = categories[categoryKey] || categories.risk;
const icon = iconSvg[categoryKey] || iconSvg.risk;
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));

document.title = `${category.title} | İK Radar | C Level`;
document.getElementById('hero-title').textContent = category.heroTitle;
document.getElementById('hero-description').textContent = category.description;
document.getElementById('breadcrumb-current').textContent = category.title;
document.getElementById('hero-icon').innerHTML = icon;
document.getElementById('hero-icon').classList.add('h-14', 'w-14', 'sm:h-20', 'sm:w-20');
document.getElementById('hero-image').src = category.heroImage;
document.getElementById('resource-title').textContent = category.resourceTitle;
document.getElementById('resource-description').textContent = category.resourceDescription;
document.querySelectorAll('[data-category-link]').forEach((link) => {
    if (link.dataset.categoryLink === categoryKey) {
        link.classList.add('bg-[#991b27]', 'text-white');
    } else {
        link.classList.add('text-navy', 'hover:bg-[#eaf7f8]');
    }
});

function articleCard(item) {
    const blocks = (item.blocks || []).map((block) => {
        const content = escapeHtml(block.content).replace(/\r?\n/g, '<br>');
        if (block.type === 'heading') return `<h4 class="mt-3 font-heading text-[12px] font-bold">${content}</h4>`;
        if (block.type === 'quote') return `<blockquote class="mt-3 border-l-2 border-[#399d9e] pl-2 text-[11px] italic text-slate-600">${content}</blockquote>`;
        if (block.type === 'list') {
            const items = block.content.split(/\r?\n/).filter(Boolean)
                .map((line) => `<li>${escapeHtml(line)}</li>`).join('');
            return `<ul class="mt-2 list-disc space-y-1 pl-4 text-[11px] leading-relaxed text-slate-600">${items}</ul>`;
        }
        return `<p class="mt-2 text-[11px] leading-relaxed text-slate-600">${content}</p>`;
    }).join('');
    return `<article data-cms-ignore class="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-card transition hover:-translate-y-1">
        <img src="${item.photo}" alt="" loading="lazy" class="h-[105px] w-full object-cover">
        <div class="p-3.5">
            <span class="inline-flex rounded-full bg-[#e6f7f7] px-2.5 py-1 text-[10px] font-bold text-[#267a7e]">${escapeHtml(item.category)}</span>
            <h3 class="mt-2 font-heading text-[14px] font-extrabold leading-snug">${escapeHtml(item.title)}</h3>
            <div class="mt-3 flex flex-wrap items-center gap-x-2 text-[10.5px] text-slate-500"><span>▣ ${escapeHtml(item.date)}</span><span>│</span><span>${escapeHtml(item.read)}</span>${item.views ? `<span>│ ◉ ${escapeHtml(item.views)}</span>` : ''}</div>
            ${blocks}
        </div>
    </article>`;
}

function featuredCard(item, actionLabel) {
    if (!item) return '';
    return `<article data-cms-ignore class="grid overflow-hidden rounded-2xl bg-[#0b2b42] text-white shadow-card md:grid-cols-[36%_1fr]">
        <img src="${item.photo}" alt="" class="h-[185px] w-full object-cover md:h-full">
        <div class="flex flex-col items-start justify-center p-5 sm:p-7">
            <span class="rounded-full bg-[#b31625] px-3 py-1 text-[11px] font-extrabold">${escapeHtml(item.category)}</span>
            <h2 class="mt-3 max-w-[580px] font-heading text-[21px] font-extrabold leading-tight sm:text-[27px]">${escapeHtml(item.title)}</h2>
            <p class="mt-2 max-w-[560px] text-[13px] leading-relaxed text-slate-200">${escapeHtml((item.blocks || []).find((block) => block.type === 'paragraph')?.content || category.description)}</p>
            <a href="#articles" class="mt-4 inline-flex rounded-full bg-white px-5 py-2 text-[13px] font-extrabold text-navy hover:bg-[#dffafa]">${actionLabel} <span class="ml-2">›</span></a>
        </div>
    </article>`;
}

function rankingPanel(title, list) {
    return `<section class="rounded-2xl border border-slate-100 bg-white p-4 shadow-card">
        <h2 class="mb-3 font-heading text-[18px] font-extrabold"><span class="mr-2 text-red-500">♨</span>${title}</h2>
        <ol class="space-y-1">${list.map((text, index) => `<li class="flex items-center gap-3 border-t border-slate-100 py-2.5"><span class="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#a4eeee] font-extrabold">${index + 1}</span><span class="flex-1 text-[12px] font-bold leading-snug">${escapeHtml(text)}</span><span class="text-lg">›</span></li>`).join('')}</ol>
    </section>`;
}

function renderRisk() {
    return `${featuredCard(category.featured, 'Yazıyı Oku')}
        <div id="articles" class="mt-5 flex items-center justify-between">
            <h2 class="section-mark font-heading text-[23px] font-extrabold">Serinin Diğer Yazıları</h2>
            <button class="rounded-full border border-slate-300 bg-white px-4 py-2 text-[12px] font-bold">En Yeniler　⌄</button>
        </div>
        <div class="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">${category.articles.map(articleCard).join('')}</div>`;
}

function renderGundem() {
    const articles = category.articles;
    return `${featuredCard(category.featured, 'Yazıyı Oku')}
        <div class="mt-4 flex flex-wrap items-center gap-2">${category.filters.map((filter, index) => `<button class="rounded-full border px-3.5 py-2 text-[11px] font-bold ${index === 0 ? 'border-[#399d9e] bg-[#399d9e] text-white' : 'border-slate-200 bg-white text-navy'}">${escapeHtml(filter)}</button>`).join('')}
            <button class="ml-auto rounded-full border border-slate-300 bg-white px-4 py-2 text-[12px] font-bold">En Yeni　⌄</button>
        </div>
        <div id="articles" class="mt-4 grid items-start gap-3 md:grid-cols-[repeat(3,minmax(0,1fr))_minmax(190px,.95fr)]">
            ${articles.map(articleCard).join('')}
            ${rankingPanel('Gündemdekiler', category.trending)}
        </div>`;
}

function renderRehber() {
    return `${featuredCard(category.featured, 'Rehberi İncele')}
        <div id="articles" class="mt-4 grid gap-4 lg:grid-cols-[1fr_270px]">
            <section>
                <h2 class="section-mark mb-3 font-heading text-[22px] font-extrabold">Rehber Kategorileri</h2>
                <div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">${category.guideCategories.map((name, index) => `<a href="#popular" class="flex min-h-[82px] items-center justify-between overflow-hidden rounded-xl border border-[#c8eeee] bg-white px-4 shadow-card hover:border-[#48b7b7]"><span class="mr-3 font-heading text-[14px] font-extrabold">${escapeHtml(name)}</span><span class="text-3xl text-[#398b8a]">${['♧','▤','◉','▦','↗','⌂'][index]}</span></a>`).join('')}</div>
            </section>
            ${rankingPanel('En Çok Okunan Rehberler', category.articles.map((item) => item.title))}
        </div>
        <div id="popular" class="mt-5 grid gap-3 sm:grid-cols-3">${category.articles.map(articleCard).join('')}</div>
        <section class="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#0b2b42] px-5 py-4 text-white">
            <h2 class="font-heading text-lg font-extrabold">Uygulamada İşinizi Kolaylaştıracak Kaynaklar</h2>
            <p class="text-sm text-slate-200">✓ Kontrol Listeleri　 ✓ Süreç Adımları　 ✓ Doküman Şablonları</p>
            <a href="index.html#hizmetlerimiz" class="rounded-full bg-white px-5 py-2.5 text-sm font-extrabold text-navy">Tüm Rehberlere Göz At　›</a>
        </section>`;
}

function renderInsights() {
    return `<div class="grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_290px]">
        <div>
            ${featuredCard(category.featured, 'Analizi Oku')}
            <h2 id="articles" class="section-mark mb-3 mt-4 font-heading text-[21px] font-extrabold">Güncel İçgörüler</h2>
            <div class="grid gap-3 sm:grid-cols-3">${category.articles.map(articleCard).join('')}</div>
        </div>
        ${rankingPanel('En Çok Okunan İçgörüler', [
            'İK’da Yapay Zekâ: Fırsatlar, Riskler ve Doğru Adımlar',
            'Yetenek Yönetiminde Yeni Yaklaşımlar',
            'KOBİ’lerde Kurumsallaşma: Nereden Başlamalı?',
            'İş Dünyasında Mevzuat Değişikliklerinin Etkisi'
        ])}
    </div>`;
}

const renderers = { risk: renderRisk, gundem: renderGundem, rehber: renderRehber, icgoruler: renderInsights };

async function loadManagedArticles() {
    try {
        const response = await fetch('/api/content');
        if (!response.ok) throw new Error(`Radar içerikleri yüklenemedi (${response.status}).`);
        const content = await response.json();
        for (const key of Object.keys(categories)) {
            const entries = (content.radarArticles || []).filter((item) => item.categoryKey === key);
            const featured = entries.find((item) => item.featured);
            categories[key].featured = featured ? { ...featured, photo: image(featured.photo, 600) } : null;
            categories[key].articles = entries.filter((item) => !item.featured).map((item) => ({
                ...item,
                photo: image(item.photo, 600)
            }));
        }
    } catch (error) {
        console.error('Yönetilen radar yazıları yüklenemedi:', error);
    }
    document.getElementById('category-content').innerHTML = (renderers[categoryKey] || renderRisk)();
}

loadManagedArticles();

const menuButton = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    mobileMenu.classList.toggle('hidden', isOpen);
});
