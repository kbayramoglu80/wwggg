const legalImage = (id, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;
const legalPages = {
    tum: {
        title: 'Mevzuat ve Yasal Bilgilendirme',
        description: 'İnsan kaynakları, çalışma hayatı ve kurumsal yönetim alanındaki güncel mevzuat, düzenleme ve yasal değişikliklere tek noktadan ulaşın.',
        hero: 'photo-1589829545856-d10d557cf95f',
        feature: { label: 'İş Hukuku', title: '2026’da İş Kanunu’nda Öne Çıkan Değişiklikler', summary: 'Çalışma hayatını doğrudan etkileyen güncel düzenlemeler, işveren ve çalışanlar için ne anlama geliyor?', image: 'photo-1589829545856-d10d557cf95f' },
        topicsTitle: 'Mevzuat Kategorileri',
        topics: [
            { title: 'İş Kanunu', count: '36 içerik', icon: '⚖', slug: 'is-kanunu' },
            { title: 'SGK ve Sosyal Güvenlik', count: '28 içerik', icon: '♙', slug: 'sgk' },
            { title: 'Ücret ve Bordro', count: '24 içerik', icon: '▦', slug: 'ucret-bordro' },
            { title: 'Çalışma Süreleri ve İzinler', count: '18 içerik', icon: '◷', slug: 'calisma-izinler' },
            { title: 'İSG', count: '22 içerik', icon: '⬡', slug: 'isg' },
            { title: 'Güncel Değişiklikler', count: '15 içerik', icon: '⟳', slug: 'guncel-degisiklikler' }
        ],
        recentTitle: 'Güncel Mevzuat Değişiklikleri',
        popularTitle: 'En Çok Okunan Mevzuat Yazıları',
        allArticles: 'Tüm Mevzuat Yazılarını Gör',
        promoTitle: 'Mevzuat Dokümanları',
        promoDescription: 'Güncel mevzuat metinleri, rehberler ve kontrol listelerine ücretsiz erişin.',
        promoAction: 'Dokümanlara Git',
        documentsTitle: 'Faydalı Dokümanlar',
        recent: [
            { title: 'Ar-Ge Teşviklerinde 2026 Düzenlemesi Yayımlandı', date: '2026-11-12', tag: 'Yeni Düzenleme', summary: 'Ar-Ge teşvikleri ve başvuru koşullarındaki güncel düzenlemelerin özeti.', image: 'photo-1552664730-d307ca884978' },
            { title: 'SGK Prim Oranlarında Güncelleme', date: '2026-11-10', tag: 'Güncelleme', summary: 'SGK prim uygulamalarındaki değişiklikler ve işverenler için önemli notlar.', image: 'photo-1554224155-6726b3ff858f' },
            { title: 'Yıllık Ücretli İzin Uygulamalarında Önemli Açıklama', date: '2026-11-06', tag: 'Duyuru', summary: 'İzin planlaması ve kayıtlarının yürütülmesine ilişkin güncel açıklamalar.', image: 'photo-1506784983877-45594efa4cbe' }
        ],
        popular: [
            { title: 'Fazla Mesai Uygulamalarında Dikkat Edilmesi Gerekenler', date: '11 Kas 2026', views: '8,4 bin', image: 'photo-1506784983877-45594efa4cbe' },
            { title: 'İSG Mevzuatında Son Değişiklikler ve İşveren Sorumlulukları', date: '8 Kas 2026', views: '7,2 bin', image: 'photo-1504307651254-35680f356dfd' },
            { title: 'Bordro Süreçlerinde Yasal Uygulamalar', date: '5 Kas 2026', views: '6,5 bin', image: 'photo-1554224155-6726b3ff858f' }
        ],
        documents: ['İş Kanunu Özet Rehberi (2026)', 'İzin Takip Tablosu (Örnek)', 'İş Sözleşmesi Örneği']
    },
    'is-kanunu': {
        title: 'İş Kanunu',
        description: '4857 sayılı İş Kanunu kapsamında çalışanlar, işverenler ve İK profesyonelleri için güncel açıklamalar, rehberler ve uygulama örnekleri.',
        hero: 'photo-1589829545856-d10d557cf95f',
        feature: { label: 'Uygulama Rehberi', title: 'İş Sözleşmesi Türleri ve Doğru Sözleşme Yönetimi', summary: 'Belirsiz, belirli süreli ve uzaktan çalışma sözleşmelerinde dikkat edilmesi gereken yasal hususlar ve uygulama önerileri.', image: 'photo-1450101499163-c8848c66ca85' },
        topicsTitle: 'İş Kanunu’nda Öne Çıkan Konular',
        topics: [
            { title: 'İş Sözleşmesi', count: '12 içerik', icon: '▤' },
            { title: 'Çalışma Süreleri', count: '9 içerik', icon: '♙' },
            { title: 'İzin Hakları', count: '8 içerik', icon: '▦' },
            { title: 'Ücret ve Yan Haklar', count: '10 içerik', icon: '▥' },
            { title: 'İşten Ayrılış Süreçleri', count: '9 içerik', icon: '↗' },
            { title: 'Disiplin ve Yaptırımlar', count: '6 içerik', icon: '⚖' }
        ],
        recentTitle: 'Son Eklenen İş Kanunu İçerikleri',
        popularTitle: 'En Çok Okunan İş Kanunu Yazıları',
        allArticles: 'Tüm İş Kanunu İçeriklerini Gör',
        promoTitle: 'İş Kanunu Kaynakları',
        promoDescription: 'İş Kanunu’na ilişkin rehberler, özet tablolar ve örnek belgeleri ücretsiz indirin.',
        promoAction: 'Kaynaklara Git',
        documentsTitle: 'Faydalı Dokümanlar',
        recent: [
            { title: 'Deneme Süresi Uygulamasında Dikkat Edilmesi Gerekenler', date: '2026-11-14', tag: 'Rehber', summary: 'Deneme süresi kararlaştırılırken sözleşme ve bildirim süreçlerinde dikkat edilecek noktalar.', image: 'photo-1450101499163-c8848c66ca85' },
            { title: 'İşten Çıkarma Sürecinde Usul ve Esaslar', date: '2026-11-11', tag: 'Analiz', summary: 'Fesih sürecinin belge, gerekçe ve bildirim adımlarıyla yürütülmesi.', image: 'photo-1521737711867-e3b97375f902' },
            { title: 'Fazla Mesai Uygulamalarında Güncel Esaslar', date: '2026-11-07', tag: 'Uygulama', summary: 'Fazla çalışma kayıtları, onaylar ve ücretlendirme hakkında pratik bilgiler.', image: 'photo-1506784983877-45594efa4cbe' }
        ],
        popular: [
            { title: 'İş Sözleşmesinin Feshi: Hangi Durumlarda Mümkün?', date: '10 Kas 2026', views: '8,7 bin', image: 'photo-1589829545856-d10d557cf95f' },
            { title: 'Çalışma Süreleri ve Fazla Mesai Hesabı', date: '6 Kas 2026', views: '6,4 bin', image: 'photo-1506784983877-45594efa4cbe' },
            { title: 'Yıllık Ücretli İzin: Haklar, Hesaplama ve Uygulama', date: '3 Kas 2026', views: '5,9 bin', image: 'photo-1506784983877-45594efa4cbe' }
        ],
        documents: ['İş Kanunu Özet Rehberi (2026)', 'İzin Takip Tablosu (Örnek)', 'İş Sözleşmesi Örneği']
    },
    sgk: {
        title: 'SGK ve Sosyal Güvenlik',
        description: 'Sosyal güvenlik mevzuatı, sigortalılık işlemleri, prim süreçleri ve teşvik uygulamalarına dair güncel bilgiler, rehberler ve pratik uygulama örnekleri.',
        hero: 'photo-1486406146926-c627a92ad1ab',
        feature: { label: 'Uygulama Rehberi', title: 'SGK Teşvikleri 2026: Güncel Uygulamalar ve Şartlar', summary: 'İstihdam maliyetlerini azaltan SGK teşvikleri, uygulama şartları ve dikkat edilmesi gereken kritik noktalar.', image: 'photo-1552664730-d307ca884978' },
        topicsTitle: 'SGK ve Sosyal Güvenlikte Öne Çıkan Konular',
        topics: [
            { title: 'Sigortalılık İşlemleri', count: '14 içerik', icon: '⬡' },
            { title: 'Prim ve Bildirge İşlemleri', count: '16 içerik', icon: '▥' },
            { title: 'SGK Teşvikleri', count: '12 içerik', icon: '☆' },
            { title: 'İş Kazası ve Meslek Hastalığı', count: '8 içerik', icon: '▤' },
            { title: 'Kısa Çalışma Ödeneği', count: '6 içerik', icon: '♙' },
            { title: 'İşsizlik Ödeneği', count: '7 içerik', icon: '♧' }
        ],
        recentTitle: 'Son Eklenen SGK İçerikleri',
        popularTitle: 'En Çok Okunan SGK Yazıları',
        allArticles: 'Tüm SGK Yazılarını Gör',
        promoTitle: 'SGK Rehberleri',
        promoDescription: 'SGK süreçlerine ilişkin güncel rehber, form ve tabloları ücretsiz olarak indirin.',
        promoAction: 'Rehberlere Git',
        documentsTitle: 'Faydalı Dokümanlar',
        recent: [
            { title: '2026 SGK Prim Oranlarında Güncelleme', date: '2026-11-13', tag: 'Güncelleme', summary: 'Prim oranları ve işveren maliyetlerine ilişkin güncel bilgiler.', image: 'photo-1554224155-6726b3ff858f' },
            { title: 'Kısa Çalışma Ödeneği: Başvuru ve Uygulama Adımları', date: '2026-11-11', tag: 'Rehber', summary: 'Başvuru hazırlığından değerlendirme aşamasına kadar temel süreç adımları.', image: 'photo-1521737711867-e3b97375f902' },
            { title: 'Sigortalı İşe Giriş ve Çıkış Süreçlerinde Güncel Uygulamalar', date: '2026-11-07', tag: 'Uygulama', summary: 'İşe giriş ve işten ayrılış bildirimlerinde dikkat edilecek süreler.', image: 'photo-1506784983877-45594efa4cbe' }
        ],
        popular: [
            { title: 'SGK Prim Teşvikleri: 2026’da Hangi Destekler Devam Ediyor?', date: '12 Kas 2026', views: '9,3 bin', image: 'photo-1554224155-6726b3ff858f' },
            { title: 'İş Kazası Bildirimi: Süreler, Sorumluluklar ve Süreç', date: '7 Kas 2026', views: '7,1 bin', image: 'photo-1504307651254-35680f356dfd' },
            { title: 'Kısa Çalışma Ödeneği: Şartlar ve Başvuru', date: '4 Kas 2026', views: '6,8 bin', image: 'photo-1521737711867-e3b97375f902' }
        ],
        documents: ['SGK Teşvikleri Uygulama Tablosu (2026)', 'Aylık Prim ve Hizmet Belgesi Kontrol Listesi', 'İş Kazası Bildirim Formu (Örnek)']
    },
    'ucret-bordro': {
        title: 'Ücret ve Bordro',
        description: 'Ücret yönetimi, bordro süreçleri, yasal kesintiler, teşvikler ve bordro mevzuatına dair güncel bilgiler, uygulamalar ve uzman rehberleri.',
        hero: 'photo-1554224155-6726b3ff858f',
        feature: { label: 'Uygulama Rehberi', title: 'Bordro Süreçlerinde Yasal Uyum ve Dikkat Edilmesi Gerekenler', summary: 'Ücret hesaplama, kesintiler, yasal bildirimler ve bordroda sık yapılan hatalara yönelik kapsamlı rehber.', image: 'photo-1554224155-6726b3ff858f' },
        topicsTitle: 'Ücret ve Bordro’da Öne Çıkan Konular',
        topics: [
            { title: 'Ücret Hesaplamaları', count: '12 içerik', icon: '▥' },
            { title: 'Bordro Uygulamaları', count: '16 içerik', icon: '▦' },
            { title: 'Yasal Kesintiler ve Bildirimler', count: '14 içerik', icon: '▤' },
            { title: 'Teşvik ve Destekler', count: '10 içerik', icon: '☆' },
            { title: 'Vergi ve SGK Kesintileri', count: '8 içerik', icon: '%' },
            { title: 'Bordro Denetimi', count: '6 içerik', icon: '⌕' }
        ],
        recentTitle: 'Son Eklenen Ücret ve Bordro İçerikleri',
        popularTitle: 'En Çok Okunan Ücret ve Bordro Yazıları',
        allArticles: 'Tüm Ücret ve Bordro Yazılarını Gör',
        promoTitle: 'Bordro Dokümanları',
        promoDescription: 'Ücret ve bordro süreçlerine ilişkin şablon, form ve rehberlere ücretsiz ulaşın.',
        promoAction: 'Dokümanlara Git',
        documentsTitle: 'Faydalı Dokümanlar',
        recent: [
            { title: '2026 Yılı Ücret Hesaplamalarında Dikkat Edilecek Hususlar', date: '2026-11-14', tag: 'Güncelleme', summary: 'Ücret hesaplamalarında yıl içinde dikkate alınması gereken güncel parametreler.', image: 'photo-1554224155-6726b3ff858f' },
            { title: 'Bordroda Sık Yapılan Hatalar ve Çözüm Önerileri', date: '2026-11-11', tag: 'Rehber', summary: 'Kontrol listeleriyle bordro hatalarını azaltmaya yönelik uygulama önerileri.', image: 'photo-1450101499163-c8848c66ca85' },
            { title: 'Ücret Yönetiminde Maliyet Kontrolü ve Verimlilik', date: '2026-11-07', tag: 'Analiz', summary: 'Ücret maliyetlerini izleme ve raporlama süreçlerine ilişkin temel yaklaşımlar.', image: 'photo-1554224155-6726b3ff858f' }
        ],
        popular: [
            { title: 'Asgari Ücretin Bordroya Etkileri: Dikkat Edilmesi Gerekenler', date: '10 Kas 2026', views: '9,8 bin', image: 'photo-1554224155-6726b3ff858f' },
            { title: 'AGİ, Vergi Dilimleri ve Ücret Hesaplaması', date: '6 Kas 2026', views: '7,1 bin', image: 'photo-1554224155-6726b3ff858f' },
            { title: 'Bordroda Teşvik Uygulamaları: Güncel Destekler ve Şartlar', date: '3 Kas 2026', views: '6,5 bin', image: 'photo-1552664730-d307ca884978' }
        ],
        documents: ['Bordro Süreçleri Kontrol Listesi (2026)', 'Ücret Hesaplama Tablosu (Örnek)', 'Bordro İşlemleri Rehberi']
    },
    'calisma-izinler': {
        title: 'Çalışma Süreleri ve İzinler',
        description: 'Çalışma süreleri, mesai uygulamaları, fazla çalışma, dinlenme süreleri ve tüm izin türlerine ilişkin güncel mevzuat, uygulama rehberleri ve örnek dokümanlar.',
        hero: 'photo-1506784983877-45594efa4cbe',
        feature: { label: 'Uygulama Rehberi', title: 'Çalışma Süreleri, Fazla Mesai ve İzin Uygulamaları', summary: 'Haftalık çalışma süresi, fazla mesai sınırları, dinlenme süreleri ve izin türlerine ilişkin detaylar.', image: 'photo-1506784983877-45594efa4cbe' },
        topicsTitle: 'Çalışma Süreleri ve İzinlerde Öne Çıkan Konular',
        topics: [
            { title: 'Çalışma Süreleri', count: '14 içerik', icon: '◷' },
            { title: 'Fazla Çalışma (Mesai)', count: '12 içerik', icon: '▱' },
            { title: 'Dinlenme Süreleri', count: '8 içerik', icon: '▦' },
            { title: 'Yıllık Ücretli İzin', count: '10 içerik', icon: '♧' },
            { title: 'Ücretli / Ücretsiz Diğer İzinler', count: '9 içerik', icon: '♡' },
            { title: 'İzin Uygulama Örnekleri', count: '7 içerik', icon: '▤' }
        ],
        recentTitle: 'Son Eklenen Çalışma Süresi ve İzin İçerikleri',
        popularTitle: 'En Çok Okunan İzin ve Çalışma Süresi Yazıları',
        allArticles: 'Tüm İzin ve Çalışma Süresi Yazılarını Gör',
        promoTitle: 'İzin ve Çalışma Süreleri Rehberi',
        promoDescription: 'İzin türleri, süreler ve uygulama örneklerini içeren rehbere ücretsiz erişin.',
        promoAction: 'Rehberi İndir',
        documentsTitle: 'Faydalı Dokümanlar',
        recent: [
            { title: 'Fazla Mesai Hesaplaması: Adım Adım Uygulama', date: '2026-11-14', tag: 'Uygulama', summary: 'Fazla çalışma sürelerinin kayıt ve ücretlendirme adımlarına yönelik pratik örnekler.', image: 'photo-1506784983877-45594efa4cbe' },
            { title: 'Yıllık İzin Planlaması: Mevzuat ve Pratik Öneriler', date: '2026-11-12', tag: 'Rehber', summary: 'Ekip planlamasıyla izin kayıtlarını birlikte yönetmeye yönelik öneriler.', image: 'photo-1506784983877-45594efa4cbe' },
            { title: 'İzin Yönetiminde Sık Yapılan Hatalar ve Çözüm Yolları', date: '2026-11-07', tag: 'Analiz', summary: 'İzin bakiyesi ve bildirim süreçlerinde sık karşılaşılan eksiklikler.', image: 'photo-1450101499163-c8848c66ca85' }
        ],
        popular: [
            { title: 'Fazla Çalışma Sınırları ve Ücret Hesaplama Esasları', date: '11 Kas 2026', views: '9,4 bin', image: 'photo-1506784983877-45594efa4cbe' },
            { title: 'Yıllık Ücretli İzin Hakkı: Süre, Kullanım ve Devri', date: '8 Kas 2026', views: '7,8 bin', image: 'photo-1506784983877-45594efa4cbe' },
            { title: 'Diğer İzin Türleri: Doğum, Ebeveyn, Evlenme, Ölüm İzni', date: '5 Kas 2026', views: '6,9 bin', image: 'photo-1521737711867-e3b97375f902' }
        ],
        documents: ['Çalışma Süreleri ve İzinler Rehberi (2026)', 'İzin Takip Tablosu (Excel Şablonu)', 'Fazla Mesai Hesaplama Formu (Örnek)']
    },
    isg: {
        title: 'İSG (İş Sağlığı ve Güvenliği)',
        description: 'Çalışanların sağlıklı ve güvenli bir ortamda çalışmasını sağlamak, yasal yükümlülükleri yerine getirmek ve iş kazalarını önlemek için güncel bilgiler, uygulamalar ve rehberler.',
        hero: 'photo-1504307651254-35680f356dfd',
        feature: { label: 'Uygulama Rehberi', title: 'İSG Mevzuatında Güncel Yükümlülükler ve Uygulama Adımları', summary: '6331 sayılı İSG Kanunu kapsamında işverenlerin yükümlülükleri, güncel düzenlemeler ve sahada uygulanabilir adımlar.', image: 'photo-1504307651254-35680f356dfd' },
        topicsTitle: 'İSG’de Öne Çıkan Konular',
        topics: [
            { title: 'Yasal Yükümlülükler', count: '12 içerik', icon: '⚖' },
            { title: 'Risk Değerlendirmesi', count: '14 içerik', icon: '⚠' },
            { title: 'İSG Eğitimleri', count: '10 içerik', icon: '♙' },
            { title: 'İş Kazası ve Meslek Hastalıkları', count: '9 içerik', icon: '♡' },
            { title: 'Acil Durum Yönetimi', count: '8 içerik', icon: '▤' },
            { title: 'Kişisel Koruyucu Donanımlar', count: '7 içerik', icon: '⬡' }
        ],
        recentTitle: 'Son Eklenen İSG İçerikleri',
        popularTitle: 'En Çok Okunan İSG Yazıları',
        allArticles: 'Tüm İSG Yazılarını Gör',
        promoTitle: 'İSG Doküman Seti',
        promoDescription: 'Risk analizi, acil durum planları, eğitim formları ve kontrol listelerine ücretsiz ulaşın.',
        promoAction: 'Dokümanları Gör',
        documentsTitle: 'Faydalı Dokümanlar',
        recent: [
            { title: 'İSG Risk Değerlendirmesi Nasıl Yapılır?', date: '2026-11-14', tag: 'Uygulama', summary: 'Tehlikelerin belirlenmesi, risklerin analiz edilmesi ve önlemlerin izlenmesi.', image: 'photo-1504307651254-35680f356dfd' },
            { title: 'Acil Durum Planı Oluşturma Rehberi (Örnek Şablon)', date: '2026-11-11', tag: 'Rehber', summary: 'Acil durum ekipleri, tahliye adımları ve tatbikat kayıtları için rehber.', image: 'photo-1504307651254-35680f356dfd' },
            { title: 'İSG Eğitimlerinde Etkili Uygulama Yöntemleri', date: '2026-11-07', tag: 'Analiz', summary: 'İSG eğitimlerinin planlanması ve katılım kayıtlarının tutulması.', image: 'photo-1521737711867-e3b97375f902' }
        ],
        popular: [
            { title: '6331 Sayılı İSG Kanunu’nda İşveren Sorumlulukları', date: '12 Kas 2026', views: '9,6 bin', image: 'photo-1504307651254-35680f356dfd' },
            { title: 'İş Kazalarını Önlemede Etkili 10 Uygulama', date: '8 Kas 2026', views: '8,1 bin', image: 'photo-1521737711867-e3b97375f902' },
            { title: 'Meslek Hastalıkları: Belirtiler, Bildirim ve Yasal Süreç', date: '5 Kas 2026', views: '6,9 bin', image: 'photo-1504307651254-35680f356dfd' }
        ],
        documents: ['İSG Kontrol Listesi (Örnek)', 'Risk Değerlendirme Tablosu (Şablon)', 'Acil Durum Planı Örneği']
    },
    'guncel-degisiklikler': {
        title: 'Güncel Mevzuat Değişiklikleri',
        description: 'İş hayatını etkileyen yeni düzenlemeler, yönetmelik değişiklikleri ve mevzuat güncellemeleriyle ilgili en güncel bilgiler ve değerlendirmeler.',
        hero: 'photo-1589829545856-d10d557cf95f',
        feature: { label: 'Yeni Düzenleme', title: 'Kasım 2026 İtibarıyla Yürürlüğe Giren Mevzuat Değişiklikleri', summary: 'İş Kanunu, SGK, bordro ve İSG alanlarında yürürlüğe giren güncel düzenlemelerin özeti ve işverenler için kritik etkileri.', image: 'photo-1589829545856-d10d557cf95f' },
        topicsTitle: 'Konuya Göre Mevzuat Değişiklikleri',
        topics: [
            { title: 'İş Hukuku Değişiklikleri', count: '18 içerik', icon: '⚖', slug: 'is-kanunu' },
            { title: 'SGK Düzenlemeleri', count: '16 içerik', icon: '♙', slug: 'sgk' },
            { title: 'Ücret ve Bordro Güncellemeleri', count: '12 içerik', icon: '▦', slug: 'ucret-bordro' },
            { title: 'İSG Düzenlemeleri', count: '10 içerik', icon: '⬡', slug: 'isg' },
            { title: 'İzin ve Çalışma Süreleri', count: '8 içerik', icon: '◷', slug: 'calisma-izinler' },
            { title: 'Diğer Mevzuat Değişiklikleri', count: '6 içerik', icon: '▤' }
        ],
        recentTitle: 'Son Eklenen Mevzuat Güncellemeleri',
        popularTitle: 'Öne Çıkan Düzenlemeler',
        allArticles: 'Tüm Mevzuat Değişikliklerini Gör',
        promoTitle: 'Mevzuat Alarmı',
        promoDescription: 'Yeni düzenlemelerden ilk siz haberdar olun.',
        promoAction: 'Bildirim Al',
        documentsTitle: 'Tarih Aralığına Göre Ara',
        dateFilter: true,
        recent: [
            { title: 'SGK Prim Teşviklerinde Yeni Uygulama Usul ve Esasları', date: '2026-11-14', tag: 'SGK', summary: 'SGK prim desteklerinde kapsam ve başvuru süreçlerine ilişkin güncel açıklamalar.', image: 'photo-1554224155-6726b3ff858f' },
            { title: 'Yıllık Ücretli İzin Uygulamasına İlişkin Yönetmelik Değişikliği', date: '2026-11-10', tag: 'İş Kanunu', summary: 'İzin planlaması ve devri konularında yeni düzenlemeler getirildi.', image: 'photo-1506784983877-45594efa4cbe' },
            { title: 'İSG Eğitimlerinde Güncellenen Usul ve Esaslar', date: '2026-11-05', tag: 'İSG', summary: 'Eğitim süreleri ve içeriklerine ilişkin güncel uygulama bilgileri.', image: 'photo-1504307651254-35680f356dfd' }
        ],
        popular: [
            { title: 'Çalışma Mevzuatında Kasım 2026 Güncellemeleri', date: '14 Kas 2026', views: '9,8 bin', image: 'photo-1589829545856-d10d557cf95f' },
            { title: 'Asgari Ücret ve Yan Haklara İlişkin Yeni Düzenlemeler', date: '10 Kas 2026', views: '7,6 bin', image: 'photo-1554224155-6726b3ff858f' },
            { title: 'İSG Mevzuatında Önemli Değişiklikler', date: '5 Kas 2026', views: '6,9 bin', image: 'photo-1504307651254-35680f356dfd' }
        ],
        documents: []
    }
};

const requestedCategory = new URLSearchParams(window.location.search).get('kategori') || 'tum';
const categoryKey = legalPages[requestedCategory] ? requestedCategory : 'tum';
const page = legalPages[categoryKey];
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));
const readableDate = (date) => new Date(`${date}T12:00:00`).toLocaleDateString('tr-TR', {
    day: 'numeric', month: 'short', year: 'numeric'
});

document.title = `${page.title} | Mevzuat | C Level`;
document.getElementById('hero-title').textContent = page.title;
document.getElementById('hero-description').textContent = page.description;
document.getElementById('legal-hero').style.backgroundImage = `url("${legalImage(page.hero, 1800)}")`;
document.getElementById('breadcrumb-current').textContent = categoryKey === 'tum' ? '' : ` › ${page.title}`;
document.getElementById('featured-heading').textContent = categoryKey === 'tum' ? 'Öne Çıkan Mevzuat İçeriği' : 'Öne Çıkan İçerik';
document.getElementById('topics-heading').textContent = page.topicsTitle;
document.getElementById('recent-heading').textContent = page.recentTitle;
document.getElementById('popular-heading').textContent = page.popularTitle;
document.getElementById('all-articles-link').textContent = `${page.allArticles}　→`;
document.getElementById('promo-title').textContent = page.promoTitle;
document.getElementById('promo-description').textContent = page.promoDescription;
document.getElementById('promo-link').textContent = `${page.promoAction}　→`;
document.getElementById('documents-heading').textContent = page.documentsTitle;

document.querySelectorAll('[data-legal-link]').forEach((link) => {
    const active = link.dataset.legalLink === categoryKey;
    link.classList.toggle('bg-[#399d9e]', active);
    link.classList.toggle('text-white', active);
    link.classList.toggle('text-navy', !active);
    link.classList.toggle('hover:bg-[#eaf7f8]', !active);
});

function renderFeatureCard(feature) {
    const card = document.getElementById('featured-card');
    if (!feature) {
        card.style.backgroundImage = '';
        card.replaceChildren();
        return;
    }
    card.style.backgroundImage =
        `linear-gradient(90deg, rgba(5,24,40,.98), rgba(9,37,57,.83) 54%, rgba(9,37,57,.08)), url("${legalImage(feature.image, 1200)}")`;
    card.classList.add('bg-cover', 'bg-center');
    card.innerHTML = `
        <div class="flex min-h-[205px] max-w-[590px] flex-col items-start justify-center p-5 sm:min-h-[225px] sm:p-7">
            <span class="rounded-full bg-[#4bb6ad] px-3 py-1 text-[10px] font-bold text-white">${escapeHtml(feature.label)}</span>
            <h2 class="mt-2 font-heading text-[19px] font-extrabold leading-tight sm:text-[25px]">${escapeHtml(feature.title)}</h2>
            <p class="mt-2 max-w-[520px] text-xs leading-relaxed text-slate-100 sm:text-[13px]">${escapeHtml(feature.summary)}</p>
            <a href="#recent-items" class="mt-3 inline-flex items-center gap-2 rounded-lg border border-white/60 px-4 py-2 text-xs font-bold text-white hover:bg-white/10">Detaylı İncele <span>→</span></a>
        </div>`;
}

document.getElementById('topic-grid').innerHTML = page.topics.map((topic) => {
    const href = topic.slug ? `mevzuat.html?kategori=${encodeURIComponent(topic.slug)}` : '#recent-items';
    return `<a href="${href}" class="group flex min-h-[94px] flex-col items-center justify-center gap-1 rounded-xl border border-slate-100 bg-white px-2 py-3 text-center shadow-sm transition hover:-translate-y-0.5 hover:border-[#8bd3cd] hover:shadow-card">
        <span class="text-2xl text-[#399d9e]" aria-hidden="true">${escapeHtml(topic.icon)}</span>
        <span class="font-heading text-[10px] font-extrabold leading-tight sm:text-[11px]">${escapeHtml(topic.title)}</span>
        <span class="text-[10px] text-slate-500">${escapeHtml(topic.count)}</span>
    </a>`;
}).join('');

function renderRecentArticles(items) {
    document.getElementById('recent-grid').innerHTML = items.map((item) => `
        <article class="recent-card grid gap-3 rounded-xl border border-slate-100 bg-white p-2.5 shadow-sm transition hover:shadow-card sm:grid-cols-[52px_minmax(0,1fr)_auto] sm:items-center"
            data-search="${escapeHtml(`${item.title} ${item.summary} ${item.tag}`.toLocaleLowerCase('tr-TR'))}" data-date="${escapeHtml(item.date)}">
            <time datetime="${escapeHtml(item.date)}" class="flex flex-col items-center justify-center rounded-lg bg-slate-50 p-1.5 text-center text-[10px] font-bold text-navy">${readableDate(item.date)}</time>
            <div class="flex min-w-0 items-center gap-3">
                <img src="${legalImage(item.image, 180)}" alt="" loading="lazy" class="h-12 w-14 shrink-0 rounded-lg object-cover">
                <div class="min-w-0">
                    <h3 class="font-heading text-[12px] font-extrabold leading-snug">${escapeHtml(item.title)}</h3>
                    <p class="mt-1 line-clamp-1 text-[10px] text-slate-500">${escapeHtml(item.summary)}</p>
                </div>
            </div>
            <div class="flex items-center justify-between gap-2 sm:justify-end">
                <span class="rounded-full bg-[#e1f5f3] px-2.5 py-1 text-[10px] font-bold text-[#267a7e]">${escapeHtml(item.tag)}</span>
                <a href="#recent-items" aria-label="İçeriği incele: ${escapeHtml(item.title)}" class="rounded-full border border-slate-200 px-3 py-1.5 text-[10px] font-bold hover:border-[#399d9e]">İncele →</a>
            </div>
        </article>`).join('');
}

function renderPopularArticles(items) {
    document.getElementById('popular-list').innerHTML = items.map((item) => `
        <article class="popular-card flex items-center gap-2.5" data-search="${escapeHtml(item.title.toLocaleLowerCase('tr-TR'))}">
            <img src="${legalImage(item.image, 180)}" alt="" loading="lazy" class="h-12 w-[72px] shrink-0 rounded-lg object-cover">
            <div class="min-w-0">
                <h3 class="font-heading text-[11px] font-extrabold leading-snug">${escapeHtml(item.title)}</h3>
                <p class="mt-1 flex items-center gap-1 text-[9px] text-slate-500"><span>▣ ${escapeHtml(item.date)}</span><span>·</span><span>◉ ${escapeHtml(item.views)}</span></p>
            </div>
        </article>`).join('');
}

function renderManagedArticles() {
    const feature = page.feature;
    renderFeatureCard(feature);
    renderRecentArticles(page.recent);
    renderPopularArticles(page.popular);
}

renderManagedArticles();

document.getElementById('documents-list').innerHTML = page.documents.length
    ? page.documents.map((name, index) => `
        <a href="#documents" class="flex items-center gap-2 rounded-lg border border-transparent px-2 py-2 text-[11px] font-medium hover:border-slate-100 hover:bg-slate-50">
            <span class="grid h-7 w-7 shrink-0 place-items-center rounded-md ${index === 0 ? 'bg-red-50 text-red-600' : index === 1 ? 'bg-green-50 text-green-700' : 'bg-blue-50 text-blue-700'}">${index === 0 ? 'PDF' : index === 1 ? 'XLS' : 'DOC'}</span>
            <span class="min-w-0 flex-1">${escapeHtml(name)}</span><span aria-hidden="true">↓</span>
        </a>`).join('')
    : '<p class="text-xs leading-relaxed text-slate-500">Bu kategori için yeni dokümanlar eklendikçe burada listelenecektir.</p>';

if (page.dateFilter) {
    document.getElementById('date-filter').classList.remove('hidden');
    document.getElementById('date-filter').classList.add('grid');
    document.getElementById('documents-list').classList.add('hidden');
    document.getElementById('documents-heading').textContent = 'Tarih Aralığına Göre Ara';
}

document.getElementById('promo-link').addEventListener('click', (event) => {
    if (page.promoAction === 'Bildirim Al') {
        event.preventDefault();
        window.location.href = 'index.html#footer-cta';
    }
});

fetch('/api/content')
    .then((response) => {
        if (!response.ok) throw new Error(`Mevzuat yazıları yüklenemedi (${response.status}).`);
        return response.json();
    })
    .then((content) => {
        const entries = (content.mevzuatArticles || []).filter((article) => article.categoryKey === categoryKey);
        page.feature = entries.find((article) => article.placement === 'featured') || null;
        page.recent = entries.filter((article) => article.placement === 'recent');
        page.popular = entries.filter((article) => article.placement === 'popular');
        renderManagedArticles();
        filterArticles();
    })
    .catch((error) => console.error('Yönetilen mevzuat yazıları yüklenemedi:', error));

function filterArticles() {
    const query = document.getElementById('article-search').value.trim().toLocaleLowerCase('tr-TR');
    const start = document.getElementById('date-start').value;
    const end = document.getElementById('date-end').value;
    let visible = 0;
    document.querySelectorAll('.recent-card').forEach((card) => {
        const matchesText = !query || card.dataset.search.includes(query);
        const matchesStart = !start || card.dataset.date >= start;
        const matchesEnd = !end || card.dataset.date <= end;
        const show = matchesText && matchesStart && matchesEnd;
        card.classList.toggle('hidden', !show);
        if (show) visible += 1;
    });
    document.querySelectorAll('.popular-card').forEach((card) => {
        card.classList.toggle('hidden', Boolean(query) && !card.dataset.search.includes(query));
    });
    document.getElementById('results-count').textContent = `${visible} içerik`;
    document.getElementById('empty-results').classList.toggle('hidden', visible > 0);
}

document.getElementById('search-form').addEventListener('submit', (event) => event.preventDefault());
document.getElementById('article-search').addEventListener('input', filterArticles);
document.getElementById('date-filter-button').addEventListener('click', filterArticles);
filterArticles();

const menuButton = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    mobileMenu.classList.toggle('hidden', isOpen);
});
