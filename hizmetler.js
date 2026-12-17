const categories = {
    'ik-danismanligi': {
        title: 'İnsan Kaynakları Danışmanlığı Hizmetleri',
        shortTitle: 'İnsan Kaynakları Danışmanlığı',
        description: 'İşletmenizin insan kaynağını daha verimli, bağlı ve sürdürülebilir yönetebilmesi için uçtan uca danışmanlık çözümleri sunuyoruz.',
        intro: 'İnsan kaynakları süreçlerinizin tüm aşamalarında ihtiyaçlarınıza uygun, uygulanabilir ve ölçülebilir çözümler geliştiriyoruz.',
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=85',
        benefitsTitle: 'Bu Hizmetlerle Size Neler Sağlarız?',
        benefits: ['Daha verimli İK süreçleri', 'Daha bağlı ve yetkin ekipler', 'Mevzuata uyum ve risk kontrolü', 'Ölçülebilir performans artışı', 'Sürdürülebilir kurumsal gelişim'],
        serviceSlugs: ['ik-check-up', 'dis-kaynak-ik-yonetimi', 'ik-sistem-kurulumu', 'bordro-ozluk-yonetimi', 'performans-ucret-yonetimi', 'egitim-ve-gelisim', 'secme-ve-yerlestirme', 'cv-kariyer-danismanligi', 'dijital-ik-araclari', 'mevzuat-takip-uyum'],
    },
    'yonetim-danismanligi': {
        title: 'Yönetim Danışmanlığı Hizmetleri',
        shortTitle: 'Yönetim Danışmanlığı',
        description: 'İşletmenizin stratejik hedeflerine ulaşması, daha verimli, rekabetçi ve sürdürülebilir bir yapıya kavuşması için bütünsel danışmanlık çözümleri sunuyoruz.',
        intro: 'Yönetim, organizasyon ve operasyon süreçlerinizi analiz ederek kurumsal yapınızı güçlendiren, ölçülebilir ve sürdürülebilir çözümler geliştiriyoruz.',
        image: 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&w=1920&q=85',
        benefitsTitle: 'Bu Hizmetlerle İşletmenize Neler Sağlarız?',
        benefits: ['Daha verimli ve kârlı süreçler', 'Güçlü ve uyumlu organizasyon', 'Rekabet gücünde artış', 'Stratejik hedeflere uyum', 'Sürdürülebilir büyüme'],
        serviceSlugs: ['organizasyon-yapilandirma', 'kurumsallasma-surec-gelistirme', 'calisan-deneyimi-baglilik', 'degisim-donusum-yonetimi', 'stratejik-yonetim-danismanligi', 'isg-kalite-destegi'],
    },
    'dijital-destek': {
        title: 'Dijital Destek Hizmetleri',
        shortTitle: 'Dijital Destek',
        description: 'İş süreçlerinizi dijital çözümlerle destekleyerek daha verimli, entegre ve rekabetçi bir yapıya kavuşmanıza yardımcı oluyoruz.',
        intro: 'İşletmenizin dijital dönüşüm yolculuğunda ihtiyaçlarınıza uygun teknoloji, altyapı, uygulama ve satın alma çözümleri sunuyoruz.',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1920&q=85',
        benefitsTitle: 'Dijital Çözümlerle İşletmenize Neler Sağlarız?',
        benefits: ['Operasyonel verimlilik', 'Süreçler arası entegrasyon', 'Veri güvenliği ve süreklilik', 'Ölçeklenebilir teknoloji altyapısı', 'Rekabet gücünde artış'],
        serviceSlugs: ['kurumsal-dijital-satinalmalar', 'teknolojik-satinalmalar', 'dijital-altyapi-kurulum', 'erp-kurulumlari'],
    },
};

const serviceCatalog = [
    { slug: 'ik-check-up', title: 'İK Check-Up', category: 'ik-danismanligi', summary: 'İK süreçlerinizi bütünsel olarak değerlendirir, mevcut durumunuzu analiz eder ve iyileştirme alanlarına yönelik yol haritası sunar.', image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1920&q=85' },
    { slug: 'dis-kaynak-ik-yonetimi', title: 'Dış Kaynak İK Yönetimi', category: 'ik-danismanligi', summary: 'İK süreçlerinizi uzman ekibimize emanet edin; operasyonel yükünüzü hafifletin, stratejik işlerinize odaklanın.', image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1920&q=85' },
    { slug: 'ik-sistem-kurulumu', title: 'İK Sistem Kurulumu', category: 'ik-danismanligi', summary: 'İnsan kaynakları süreçlerinizi baştan sona kurgulayarak, şirketinize özel, sürdürülebilir ve uygulanabilir bir İK yönetim sistemi kuruyoruz.', image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1920&q=85' },
    { slug: 'bordro-ozluk-yonetimi', title: 'Bordro ve Özlük Yönetimi', category: 'ik-danismanligi', summary: 'Bordro, özlük ve tüm yasal bildirim süreçlerinizi mevzuata tam uyumlu, hatasız ve güvenli bir şekilde yönetiyoruz.', image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1920&q=85' },
    { slug: 'performans-ucret-yonetimi', title: 'Performans ve Ücret Yönetimi', category: 'ik-danismanligi', summary: 'Çalışan performansını adil, ölçülebilir ve kurum hedefleriyle uyumlu hale getiren sistemler tasarlıyoruz.', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1920&q=85' },
    { slug: 'egitim-ve-gelisim', title: 'Eğitim ve Gelişim', category: 'ik-danismanligi', summary: 'Çalışanlarınızın yetkinliklerini geliştirerek bireysel ve kurumsal performansı artıran öğrenme çözümleri sunuyoruz.', image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1920&q=85' },
    { slug: 'secme-ve-yerlestirme', title: 'Seçme ve Yerleştirme', category: 'ik-danismanligi', summary: 'Doğru yetenekleri doğru rol ve kurum kültürünüze uygun şekilde kazandırarak sürdürülebilir başarınıza katkı sağlıyoruz.', image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1920&q=85' },
    { slug: 'cv-kariyer-danismanligi', title: 'CV Hazırlama ve Kariyer Danışmanlığı', category: 'ik-danismanligi', summary: 'Kariyer hedeflerinize uygun, profesyonel ve etkileyici bir CV ile iş başvurularınızda fark yaratmanızı sağlıyoruz.', image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=1920&q=85' },
    { slug: 'dijital-ik-araclari', title: 'Dijital İK Araçları ve Raporlama Çözümleri', category: 'ik-danismanligi', summary: 'İK süreçlerinizi dijitalleştirerek daha hızlı, ölçülebilir ve veri odaklı bir yönetime geçmenizi sağlıyoruz.', image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1920&q=85' },
    { slug: 'mevzuat-takip-uyum', title: 'Mevzuat Takip ve Uyum Desteği', category: 'ik-danismanligi', summary: 'İş hukuku, SGK, bordro ve ilgili mevzuattaki değişimleri sizin için takip ediyor, süreçlerinizi mevzuata uyumlu hale getiriyoruz.', image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1920&q=85' },
    { slug: 'organizasyon-yapilandirma', title: 'Organizasyon ve Yapılandırma', category: 'yonetim-danismanligi', summary: 'Şirket hedeflerinize uygun organizasyon yapısını tasarlar, görev ve sorumlulukları netleştiririz.', image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1920&q=85' },
    { slug: 'kurumsallasma-surec-gelistirme', title: 'Kurumsallaşma ve Süreç Geliştirme', category: 'yonetim-danismanligi', summary: 'İş süreçlerinizi standartlaştırarak daha verimli, kontrol edilebilir ve ölçeklenebilir bir kurumsal yapı oluştururuz.', image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1920&q=85' },
    { slug: 'calisan-deneyimi-baglilik', title: 'Çalışan Deneyimi ve Bağlılığı', category: 'yonetim-danismanligi', summary: 'Çalışan memnuniyeti, bağlılık ve kurum kültürünü güçlendiren uygulamalar geliştiririz.', image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1920&q=85' },
    { slug: 'degisim-donusum-yonetimi', title: 'Değişim ve Dönüşüm Yönetimi', category: 'yonetim-danismanligi', summary: 'Dijital, organizasyonel ve kültürel dönüşüm süreçlerinde planlama, uygulama ve adaptasyon desteği sunarız.', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1920&q=85' },
    { slug: 'stratejik-yonetim-danismanligi', title: 'Stratejik Yönetim Danışmanlığı', category: 'yonetim-danismanligi', summary: 'Orta ve uzun vadeli hedeflerinize ulaşmanız için strateji geliştirme ve performans yönetimi desteği veririz.', image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1920&q=85' },
    { slug: 'isg-kalite-destegi', title: 'İSG, Çevre ve Kalite Yönetimi Desteği', category: 'yonetim-danismanligi', summary: 'İş sağlığı ve güvenliği, çevre ve kalite sistemlerinde mevzuata uyum, kurulum ve geliştirme çalışmalarında çözüm ortaklarımızla destek sunarız.', image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1920&q=85' },
    { slug: 'kurumsal-dijital-satinalmalar', title: 'Kurumsal Dijital Satın Almalar', category: 'dijital-destek', summary: 'İşletmenizin operasyonel ihtiyaçlarına uygun ürün ve hizmetlerin tedarik, değerlendirme ve satın alma süreçlerini yönetiriz.', image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1200&q=80' },
    { slug: 'teknolojik-satinalmalar', title: 'Teknolojik Satın Almalar', category: 'dijital-destek', summary: 'Donanım, yazılım ve teknolojik altyapı ihtiyaçlarınız için uygun seçimi, tedariki ve devreye alımı destekleriz.', image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80' },
    { slug: 'dijital-altyapi-kurulum', title: 'Dijital Altyapı ve Kurulum', category: 'dijital-destek', summary: 'İşletmenizin dijital altyapısını planlar; donanım, yazılım, ağ ve güvenlik çözümlerinin kurulumunu ve devreye alımını yönetiriz.', image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80' },
    { slug: 'erp-kurulumlari', title: 'Şirketlere Özel ERP Kurulumları', category: 'dijital-destek', summary: 'İşletmenizin yapısına uygun ERP çözümlerini seçer, kurulum, uyarlama, eğitim ve devreye alma süreçlerinde destek oluruz.', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80' },
];

const detailContent = {
    'ik-check-up': {
        intro: 'İK süreçlerinizi bütünsel olarak değerlendiriyor, mevcut durumunuzu analiz ediyor ve iyileştirme alanlarınızı net bir yol haritasına dönüştürüyoruz.',
        stages: [
            { title: 'Ücretsiz Ön Check-Up Testi', text: 'İK süreçlerinizin temel sorularla hızlıca değerlendirilmesini sağlar.', bullets: ['Mevcut durumunuzu hızlıca görün', 'Öncelikli gelişim alanlarını belirleyin', 'Detaylı Check-Up için ilk adımı atın'] },
            { title: 'Detaylı İK Check-Up Hizmeti', text: 'Uzman ekibimiz şirketinize özel saha analizleri ve kapsamlı değerlendirme yapar.', bullets: ['İK süreçlerini derinlemesine analiz eder', 'Riskleri ve iyileştirme fırsatlarını ortaya koyar', 'Size özel 90 günlük aksiyon planı sunar'] },
        ],
        scopes: [
            ['Mevzuat Uyumu ve Yasal Yükümlülükler', 'İK süreçlerini güncel mevzuat doğrultusunda değerlendiririz.'],
            ['İK Süreç ve Politika Analizi', 'Mevcut uygulamaları, politika ve prosedürleri inceleriz.'],
            ['Organizasyon Yapısı ve Sorumluluklar', 'Görev dağılımını ve organizasyon yapısını gözden geçiririz.'],
            ['Özlük, Bordro, İzin ve Puantaj', 'İdari süreçleri tutarlılık ve mevzuat açısından değerlendiririz.'],
            ['İşe Alım ve İşten Ayrılış', 'Çalışan yaşam döngüsündeki deneyim ve işleyişi analiz ederiz.'],
            ['Performans, Ücret ve Yan Haklar', 'Performans ve ödüllendirme sistemlerinin etkinliğini ölçeriz.'],
            ['Eğitim ve Yetkinlik Yönetimi', 'Gelişim ihtiyaçlarını ve yetkinlik uygulamalarını değerlendiririz.'],
            ['İSG ve Çevre Süreçleri', 'İş sağlığı, güvenlik ve çevre süreçlerinde uyumu inceleriz.'],
        ],
        process: ['Ön Görüşme ve İhtiyaç Analizi', 'Veri Toplama ve Mevcut Durum Analizi', 'Bulgular ve İyileştirme Önerileri', 'Aksiyon Planı (90 Gün)', 'Raporlama ve Takip Desteği'],
        benefits: ['Daha verimli İK süreçleri', 'Mevzuata uyum ve risk kontrolü', 'Doğru organizasyon yapısı', 'Çalışan bağlılığı artışı', 'Sürdürülebilir kurumsal gelişim'],
    },
    'dis-kaynak-ik-yonetimi': {
        intro: 'İK operasyonlarınızı uzman ekibimizle uçtan uca yürütür, şirketinizin günlük iş yükünü azaltırken çalışan deneyimini güçlendiririz.',
        scopes: [
            ['İşe Alım ve Yerleştirme', 'İhtiyaca uygun yetenekleri bulur, işe alım sürecini yönetiriz.'],
            ['Özlük Yönetimi', 'Personel özlük dosyalarını, belgeleri ve yasal süreçleri takip ederiz.'],
            ['İzin, Puantaj ve Devamsızlık', 'İzin, mesai ve puantaj verilerinin düzenli takibini sağlarız.'],
            ['Bordro Veri Yönetimi', 'Bordro için gerekli verileri kontrol eder, süreçleri koordine ederiz.'],
            ['Raporlama ve Analiz', 'Aylık İK raporlarıyla süreçlerinizi ölçülebilir ve yönetilebilir kılarız.'],
            ['Periyodik Danışmanlık', 'Düzenli toplantılarla gelişim alanlarını belirler, sürekli destek sunarız.'],
        ],
        why: ['İK süreçlerinde uzman ve güncel mevzuat desteği alırsınız.', 'Operasyonel yükleri devrederek zaman ve kaynak tasarrufu sağlarsınız.', 'Riskleri azaltır, mevzuat uyumunu güvence altına alırsınız.', 'Kendi ekibiniz profesyonel İK yönetimi avantajı elde eder.'],
        process: ['İhtiyaç ve Kapsam Analizi', 'Hizmet Planının Oluşturulması', 'Süreçlerin Yönetimi ve Uygulama', 'Düzenli Raporlama ve Toplantı', 'Sürekli Gelişim ve Optimizasyon'],
        benefits: ['Zaman tasarrufu', 'Maliyet avantajı', 'Mevzuata tam uyum', 'Operasyonel verimlilik', 'Stratejik odaklanma'],
    },
    'ik-sistem-kurulumu': {
        intro: 'Şirketinizin yapısına ve büyüme hedeflerine uygun, düzenli ve sürdürülebilir bir insan kaynakları yönetim sistemi kurarız.',
        scopes: [
            ['Organizasyon Şeması', 'Şirket yapısını, raporlama ilişkilerini ve sorumlulukları belirleriz.'],
            ['Görev Tanımları', 'Pozisyonların kapsamını ve başarı beklentilerini netleştiririz.'],
            ['Yetkinlik Matrisi', 'Roller için gerekli yetkinlikleri tanımlar, gelişimi izleriz.'],
            ['Politika ve Prosedürler', 'İK süreçlerini standartlaştıran dokümanları hazırlarız.'],
            ['İK Süreç Akışları', 'İşe alım, oryantasyon, izin ve işten ayrılış süreçlerini kurgularız.'],
            ['Disiplin ve İzin Yönetimi', 'Tutarlı ve mevzuata uygun uygulama ilkeleri oluştururuz.'],
            ['Oryantasyon Sistemi', 'Yeni çalışanların kuruma uyum süreçlerini tasarlarız.'],
            ['İşten Ayrılış Süreci', 'Çıkış ve devir adımlarını kontrollü hale getiririz.'],
        ],
        why: ['Dağınık ve kişiye bağlı süreçleri kurumsal sisteme dönüştürür.', 'Hızlı büyüme ve değişime uyum sağlamanızı kolaylaştırır.', 'Mevzuat risklerini azaltır, uyum ve standartlaşma sağlar.', 'Performans, verimlilik ve çalışan bağlılığını artırır.'],
        process: ['Mevcut Durum Analizi', 'Tasarım ve Yapılandırma', 'Dokümantasyon', 'Uygulama ve Eğitim', 'Takip ve Sürekli İyileştirme'],
        benefits: ['Daha düzenli ve şeffaf İK yönetimi', 'Mevzuata tam uyum', 'Çalışan memnuniyeti ve bağlılık', 'Operasyonel verimlilik', 'Ölçeklenebilir kurum yapısı'],
    },
    'bordro-ozluk-yonetimi': {
        intro: 'Bordro ve özlük süreçlerini doğru, zamanında ve güvenli biçimde yöneterek çalışanlarınızın ve işletmenizin yasal yükümlülüklerini destekleriz.',
        scopes: [
            ['Özlük Yönetimi', 'Personel özlük dosyalarını, belge takibini ve yasal süreçleri düzenleriz.'],
            ['Bordro Yönetimi', 'Aylık bordro hazırlığı, ücret, vergi ve kesinti süreçlerini yürütürüz.'],
            ['İzin ve Puantaj Yönetimi', 'İzin, mesai ve devamsızlık verilerinin düzenli takibini sağlarız.'],
            ['İşe Giriş ve İşten Ayrılış', 'SGK bildirgeleri ve çalışan hareketlerini koordine ederiz.'],
            ['Yasal Bildirim ve Mevzuat Uyumu', 'SGK, İŞKUR ve diğer yasal süreçlerde tam uyum sağlarız.'],
            ['Raporlama ve Analiz', 'Bordro maliyetleri, çalışan hareketleri ve İK verilerini raporlarız.'],
        ],
        why: ['Mevzuata tam uyum ile yasal risklerinizi azaltır.', 'Hatasız ve zamanında bordro süreçleri sağlar.', 'İdari iş yükünüzü azaltıp ana işinize odaklanmanızı kolaylaştırır.', 'Gizlilik ve veri güvenliği standartlarıyla çalışır.'],
        process: ['Mevcut Durum Analizi', 'Süreç Yapılandırma ve Planlama', 'Uygulama ve Yönetim', 'Raporlama ve Kontrol', 'Sürekli İyileştirme ve Güncelleme'],
        benefits: ['Zaman tasarrufu', 'Yasal güvence', 'Maliyet optimizasyonu', 'Operasyonel verimlilik', 'Veri güvenliği ve gizlilik'],
    },
    'performans-ucret-yonetimi': {
        intro: 'Performans ve ücret sistemlerini kurum hedeflerinizle uyumlu, ölçülebilir ve adil bir yapıda kurarız.',
        scopes: [
            ['Performans Sistemi Tasarımı', 'Kurum hedeflerine uygun, ölçülebilir performans yapısı tasarlarız.'],
            ['Hedef ve KPI Yönetimi', 'Departman ve bireysel hedefleri belirleyerek takibi kolaylaştırırız.'],
            ['Yetkinlik ve Değerlendirme', 'Rol bazlı yetkinlikleri tanımlar ve değerlendirme ölçütleri oluştururuz.'],
            ['Ücret ve Yan Hak Yapılandırması', 'Piyasa, sektör ve iç dengeyi gözeten ücret sistemleri kurarız.'],
            ['Ücret Politikası ve Kademeler', 'Unvan, kademe ve kariyer ilerleme ilkelerini netleştiririz.'],
            ['Analiz ve Raporlama', 'Performans ve ücret verilerini anlamlı raporlara dönüştürürüz.'],
        ],
        why: ['Çalışan verimliliğini ve motivasyonunu artırır.', 'Adil, şeffaf ve objektif bir değerlendirme sağlar.', 'Doğru yetenekleri elde tutmanıza yardımcı olur.', 'Ücret politikalarında iç denge ve rekabet avantajı yaratır.'],
        process: ['Mevcut Durum Analizi', 'Sistem Tasarımı', 'Uygulama ve Devreye Alma', 'Eğitim ve Sürdürülebilirlik Desteği', 'Ölçüm, Raporlama ve İyileştirme'],
        benefits: ['Artan performans ve verimlilik', 'Çalışan motivasyonu ve bağlılık', 'Maliyet optimizasyonu', 'Adil ve şeffaf ücret yapısı', 'Kurum hedeflerine daha güçlü uyum'],
    },
    'egitim-ve-gelisim': {
        intro: 'Yetkinlik ihtiyaçlarını belirleyerek çalışanlarınızın bilgi ve becerilerini geliştiren sürdürülebilir öğrenme programları tasarlarız.',
        scopes: [
            ['Eğitim İhtiyaç Analizi', 'Kurum hedefleri ve yetkinlik gereksinimlerine göre ihtiyaçları belirleriz.'],
            ['Eğitim Planı ve Program Tasarımı', 'Ölçülebilir ve uygulanabilir öğrenme programları oluştururuz.'],
            ['Kurumsal Eğitim Uygulamaları', 'Liderlik, iletişim ve mesleki gelişim eğitimlerini planlarız.'],
            ['Yetkinlik Gelişim Programları', 'Çalışanların rol ve kariyer hedeflerine uygun gelişim sağlar.'],
            ['Liderlik ve Yönetici Gelişimi', 'Yöneticilerin liderlik ve ekip yönetimi becerilerini güçlendiririz.'],
            ['Ölçme ve Etkinlik Değerlendirme', 'Eğitim sonrası kazanımları ölçer, gelişim alanlarını izleriz.'],
        ],
        why: ['Çalışanların yetkinlik ve verimliliğini artırır.', 'Bağlılık ve motivasyonu güçlendirir.', 'Kurum kültürünü ve ortak dili geliştirir.', 'Şirket hedeflerine uyumlu, sürdürülebilir büyümeye katkı sağlar.'],
        process: ['İhtiyaç Analizi', 'Eğitim Planı ve İçerik Tasarımı', 'Uygulama', 'Etkinlik Ölçümü ve Geri Bildirim', 'Sürdürülebilir Gelişim Takibi'],
        benefits: ['Daha yetkin ve üretken ekipler', 'Artan performans ve verimlilik', 'Güçlü çalışan bağlılığı', 'Kurum kültürünün güçlenmesi', 'Stratejik hedeflere daha hızlı ulaşım'],
    },
    'secme-ve-yerlestirme': {
        intro: 'Aday arayışından işe yerleştirmeye kadar seçim sürecini yetkinlik, rol ve kurum kültürü uyumunu gözeterek yönetiriz.',
        scopes: [
            ['İhtiyaç Analizi ve Pozisyon Tanımı', 'Rolün gerekliliklerini ve başarı kriterlerini netleştiririz.'],
            ['Aday Kaynağı ve İlan Yönetimi', 'Uygun kanallardan doğru aday havuzunu oluştururuz.'],
            ['Değerlendirme ve Görüşme', 'Yetkinlik bazlı görüşme ve değerlendirme yöntemleri uygularız.'],
            ['Kısa Liste ve Aday Sunumu', 'En uygun adayları değerlendirme raporlarıyla sunarız.'],
            ['Yerleştirme ve Teklif Süreci', 'Seçilen adayla teklif, referans ve işe başlama adımlarını yürütürüz.'],
            ['Adaptasyon ve İzleme Desteği', 'Yeni çalışanın uyumunu takip eder, ihtiyaç halinde destek veririz.'],
        ],
        why: ['Doğru yeteneği bulma sürecinizi hızlandırır.', 'İşe alım maliyetlerinizi ve zaman kaybını azaltır.', 'Kurum kültürüne uyumlu adaylara erişmenizi sağlar.', 'Objektif ve yapılandırılmış değerlendirme sunar.'],
        process: ['İhtiyaç ve Pozisyon Analizi', 'Aday Araştırma ve Ön Eleme', 'Görüşme ve Değerlendirme', 'Aday Sunumu ve Seçim', 'Yerleştirme ve Adaptasyon'],
        benefits: ['Nitelikli ve doğru aday', 'Zaman tasarrufu', 'Maliyet optimizasyonu', 'Daha düşük işe alım riski', 'Kurum kültürüne uyum'],
    },
    'cv-kariyer-danismanligi': {
        intro: 'Kariyer hedeflerinizi ve deneyiminizi öne çıkaran profesyonel CV, LinkedIn ve mülakat hazırlığı desteği sunarız.',
        scopes: [
            ['Profesyonel CV Hazırlama', 'Deneyiminizi hedef pozisyona uygun, güçlü bir CV ile sunarız.'],
            ['LinkedIn Profil Optimizasyonu', 'Profesyonel dijital görünürlüğünüzü ve profilinizi güçlendiririz.'],
            ['Kariyer Planlama ve Hedef Belirleme', 'Yetkinliklerinize uygun kariyer yönünü ve adımları belirleriz.'],
            ['Mülakat Hazırlık Desteği', 'Sık sorulara yanıt, anlatım ve özgüven pratiği yaparız.'],
            ['Kariyer Gelişim Danışmanlığı', 'Mevcut yetkinliklerinizi analiz ederek gelişim alanlarını belirleriz.'],
            ['Başvuru ve Süreç Yönetimi', 'Başvurularınızı stratejik ve düzenli takip etmenize yardımcı oluruz.'],
        ],
        why: ['İş başvurularınızda daha güçlü bir izlenim oluşturur.', 'Yetkinliklerinizi doğru şekilde öne çıkarır.', 'Mülakatlarda daha özgüvenli ve hazırlıklı olmanızı sağlar.', 'Kariyer hedeflerinize daha planlı ilerlemenize yardımcı olur.'],
        process: ['Mevcut Durum ve Hedef Analizi', 'CV ve Profil Oluşturma', 'Mülakat Hazırlığı', 'Kariyer Yol Haritası', 'Takip ve Destek'],
        benefits: ['Daha güçlü iş başvuruları', 'Mülakatlarda yüksek başarı şansı', 'Kariyer hedeflerine uygun yol haritası', 'Profesyonel imaj ve görünürlük', 'Kariyerde hızlı ve planlı ilerleme'],
    },
    'dijital-ik-araclari': {
        intro: 'İK verilerini, raporlamayı ve günlük iş akışlarını doğru dijital araçlarla bir araya getirerek veriye dayalı yönetimi destekleriz.',
        scopes: [
            ['İK Dashboard Tasarımı', 'İhtiyacınıza uygun göstergeleri tek ekranda görünür hale getiririz.'],
            ['Süreç Dijitalleşmesi', 'İzin, puantaj, performans ve eğitim süreçlerini dijitalleştiririz.'],
            ['Veri Yönetimi ve Güvenliği', 'İK verilerini düzenli, güvenli ve erişilebilir şekilde yönetiriz.'],
            ['Raporlama ve İK Analitiği', 'Yönetim kararlarını destekleyen anlamlı raporlar oluştururuz.'],
            ['İK Araçları Kurulumu ve Entegrasyon', 'Mevcut sistemlerinize uygun araçları seçer ve entegre ederiz.'],
            ['Yapay Zekâ Destekli İK Çözümleri', 'Değerlendirme ve planlama süreçlerinde dijital desteği kullanırız.'],
        ],
        why: ['İK süreçlerinde zaman ve iş gücü tasarrufu sağlar.', 'Kararları veriye dayalı ve ölçülebilir hale getirir.', 'Hata riskini azaltır, süreçlerde standartlaşma sağlar.', 'Büyüyen organizasyonlarda sürdürülebilir altyapı sunar.'],
        process: ['İhtiyaç Analizi', 'Çözüm Tasarımı', 'Kurulum ve Uyarlama', 'Eğitim ve Devreye Alma', 'Takip ve Sürekli Gelişim'],
        benefits: ['Zaman tasarrufu', 'Operasyonel verimlilik', 'Veriye dayalı hızlı karar', 'Maliyet optimizasyonu', 'Şeffaf ve ölçülebilir yönetim'],
    },
    'mevzuat-takip-uyum': {
        intro: 'İş ve sosyal güvenlik mevzuatındaki güncel gelişmeleri izleyerek İK uygulamalarınızın uyumlu ve güncel kalmasına destek oluruz.',
        scopes: [
            ['Mevzuat Takibi ve Bilgilendirme', 'Yasal değişiklikleri takip eder, işletmenizi zamanında bilgilendiririz.'],
            ['Uyum Analizi ve Risk Değerlendirmesi', 'Mevcut uygulamaları mevzuat ve olası riskler açısından inceleriz.'],
            ['Süreç ve Doküman Uyumu', 'Sözleşme, politika, prosedür ve İK belgelerini güncel tutarız.'],
            ['Bordro ve Teşvik Mevzuatı', 'Bordro süreçleri ve ilgili yasal düzenlemeler için destek veririz.'],
            ['İSG ve Çevre Uyum Kontrolü', 'İş sağlığı ve güvenliği yükümlülüklerinin takibini destekleriz.'],
            ['Denetim ve Süreç Hazırlığı', 'Denetim öncesi doküman kontrolü ve rehberlik sağlarız.'],
        ],
        why: ['Yasal değişiklikleri zamanında takip edersiniz.', 'İdari para cezası ve hukuki riskleri azaltırsınız.', 'İK süreçlerinizi mevzuata uygun yönetirsiniz.', 'Denetimlere daha hazırlıklı ve güvenle girersiniz.'],
        process: ['Mevcut Durum Analizi', 'Mevzuat Uyum Kontrolü', 'Risk Analizi ve Aksiyon Planı', 'Uygulama ve İyileştirme', 'Sürekli Takip ve Güncelleme'],
        benefits: ['Mevzuata uyumlu ve güvenli süreçler', 'Ceza ve hukuki risklerin azaltılması', 'Operasyonel güvenlik ve süreklilik', 'Kurumsal itibarın güçlenmesi', 'Denetimlere hazırlık ve uyum avantajı'],
    },
};

const detailEnhancements = {
    'organizasyon-yapilandirma': {
        intro: 'Şirketinizin stratejisi ve büyüme planları doğrultusunda organizasyon yapınızı analiz ediyor, oluşturuyor ve geliştiriyoruz.',
        scopes: [
            ['Organizasyon Tasarımı', 'İş hedeflerinize uygun, etkin ve yalın bir organizasyon yapısı kurarız.'],
            ['Görev ve Sorumluluk Tanımları', 'Pozisyonların görev, yetki ve sorumluluklarını netleştiririz.'],
            ['Yetki ve Sorumluluk Dengesi', 'Karar alma ve onay mekanizmalarını belirleyerek işleyişi hızlandırırız.'],
            ['Departman ve Süreç Yapılandırma', 'Departmanları, rolleri ve iş akışlarını birlikte optimize ederiz.'],
            ['Kurumsal Yönetim ve İletişim', 'Birimler arası iş birliği ve iletişim yapısını güçlendiririz.'],
            ['Büyüme ve Ölçeklenme Desteği', 'Mevcut yapıyı büyüme hedeflerinize uygun şekilde geliştiririz.'],
        ],
        why: ['Şirket içi rol ve sorumlulukları netleştirir.', 'İş süreçlerinde verimlilik ve hız kazandırır.', 'Kaynakların daha etkin kullanılmasını sağlar.', 'Büyüme ve değişim süreçlerine uyumu kolaylaştırır.', 'Kurumsal yönetim ve hesap verebilirliği güçlendirir.'],
        process: ['Mevcut Durum Analizi', 'Tasarım ve Yapılandırma', 'Uygulama Planı', 'Kurum İçi Uygulama', 'Takip ve İyileştirme'],
        benefits: ['Daha verimli ve etkin işleyiş', 'Kaynak optimizasyonu ve maliyet kontrolü', 'Net rol ve sorumluluklar', 'Kurumsal düzen ve sürdürülebilirlik', 'Büyüme hedeflerine uygun yapı', 'Daha güçlü kurumsal iletişim'],
    },
    'kurumsallasma-surec-gelistirme': {
        intro: 'İşletmenizin kurumsallaşma yolculuğunda süreçlerinizi analiz ediyor, tasarlıyor, uyguluyor ve sürekli gelişimi destekliyoruz.',
        scopes: [
            ['Kurumsallaşma Yol Haritası', 'Mevcut durumu analiz ederek şirketinize özel kurumsallaşma planı oluştururuz.'],
            ['Süreç Analizi ve Tasarımı', 'İş süreçlerinizi uçtan uca analiz eder, standart ve verimli akışlar tasarlarız.'],
            ['Politika, Prosedür ve Talimatlar', 'İşleyişi destekleyen kurumsal politika ve dokümanları hazırlarız.'],
            ['Yetki ve Onay Mekanizmaları', 'Görev, yetki ve sorumlulukları netleştirerek kontrol yapısını kurarız.'],
            ['Performans ve Süreç Göstergeleri', 'KPI ve raporlama altyapısıyla süreçlerin etkinliğini ölçeriz.'],
            ['Sürekli İyileştirme ve İzleme', 'Performansı izleyerek iyileştirme fırsatlarını hayata geçiririz.'],
        ],
        why: ['Dağınık ve kişiye bağımlı işleyişi ortadan kaldırır.', 'İş süreçlerinde standartlaşma ve kontrol sağlar.', 'Verimlilik, kalite ve operasyonel hız kazandırır.', 'Büyüme ve sürdürülebilirlik için sağlam bir altyapı oluşturur.', 'Kurumsal kimlik ve yönetim disiplinini güçlendirir.'],
        process: ['Mevcut Durum Analizi', 'Kurumsallaşma Yol Haritası', 'Süreç ve Doküman Tasarımı', 'Uygulama ve Yaygınlaştırma', 'İzleme ve Sürekli Gelişim'],
        benefits: ['Daha düzenli ve etkin işleyiş', 'Maliyet kontrolü ve verimlilik', 'Kurumsal risklerin azaltılması', 'Sürdürülebilir büyüme altyapısı', 'Kalite ve hizmet standartları', 'Değer artışı ve rekabet avantajı'],
    },
    'calisan-deneyimi-baglilik': {
        intro: 'Çalışanlarınızın ihtiyaç, beklenti ve deneyim yolculuğunu bütüncül biçimde ele alarak bağlılığı artıran uygulamalar geliştiriyoruz.',
        scopes: [
            ['Çalışan Deneyimi Analizi', 'Çalışan yolculuğunu uçtan uca değerlendirip kritik temas noktalarını belirleriz.'],
            ['Bağlılık ve Memnuniyet Ölçümü', 'Anket ve odak grup çalışmalarıyla çalışan deneyimini ölçeriz.'],
            ['Çalışan Değer Önerisi (EVP)', 'Kurumunuzun çalışanlara sunduğu değeri tanımlar ve güçlendiririz.'],
            ['Takdir ve Ödüllendirme Sistemleri', 'Başarı ve katkının sürdürülebilir şekilde takdir edilmesini sağlarız.'],
            ['Çalışan Refahı ve İyi Oluş', 'Fiziksel, zihinsel ve sosyal iyilik halini destekleyen programlar tasarlarız.'],
            ['Bağlılık Gelişim Yol Haritası', 'Ölçüm sonuçlarını gelişim hedefleri ve uygulama planına dönüştürürüz.'],
        ],
        why: ['Çalışan memnuniyetini ve motivasyonunu artırır.', 'Yetenekli çalışanları elde tutmayı kolaylaştırır.', 'İşveren markanızı güçlendirir.', 'Devamsızlık ve çalışan devir oranlarını düşürmeye yardımcı olur.', 'Daha verimli ve sürdürülebilir bir iş ortamı oluşturur.'],
        process: ['Mevcut Durum Analizi', 'Deneyim ve Bağlılık Tasarımı', 'Uygulama ve Yayılım', 'Ölçüm ve Değerlendirme', 'Sürekli Gelişim Planı'],
        benefits: ['Daha yüksek çalışan bağlılığı', 'Artan verimlilik ve performans', 'Azalan çalışan devir oranı', 'Güçlü işveren markası', 'Daha sağlıklı ve mutlu çalışma ortamı', 'Uzun vadeli sürdürülebilir büyüme'],
    },
    'degisim-donusum-yonetimi': {
        intro: 'Şirketinizde planlı, yönetilebilir ve sürdürülebilir bir değişim süreci tasarlıyor; insan, süreç ve teknoloji boyutlarında destek sağlıyoruz.',
        scopes: [
            ['Dönüşüm Stratejisi', 'Hedeflerinize uygun değişim ve dijital dönüşüm stratejisi geliştiririz.'],
            ['Değişim Yönetim Planı', 'Hedef, kapsam, paydaş ve iletişim adımlarını içeren yol haritası hazırlarız.'],
            ['Kültür ve İnsan Odaklı Dönüşüm', 'Çalışanların katılımını ve değişime uyumunu destekleyen uygulamalar tasarlarız.'],
            ['Süreç ve Operasyonel Dönüşüm', 'İş yapış biçimlerini iyileştirerek çevik ve verimli süreçler kurarız.'],
            ['Dijital Dönüşüm ve Teknoloji Uyumu', 'Teknoloji seçimi ve dijital araçların uygulamaya alınmasını destekleriz.'],
            ['Performans ve Sürdürülebilirlik', 'Dönüşüm etkisini ölçer, kazanımların kalıcı olmasını sağlarız.'],
        ],
        why: ['Hızla değişen iş ortamına uyum sağlar.', 'Verimlilik ve rekabet gücünü artırır.', 'Çalışanların sürece aktif katılımını destekler.', 'Direnci azaltır, değişimi daha sağlıklı yönetir.', 'Sürdürülebilir büyüme ve kurumsal dayanıklılığı güçlendirir.'],
        process: ['Mevcut Durum Analizi', 'Dönüşüm Stratejisi', 'Planlama ve Uygulama', 'İzleme ve Ölçüm', 'Sürdürülebilirlik ve Gelişim'],
        benefits: ['Daha çevik ve rekabetçi yapı', 'Operasyonel verimlilik ve maliyet avantajı', 'Çalışan katılımı ve uyum', 'Sürdürülebilir büyüme', 'Dijital olgunluk ve teknoloji entegrasyonu', 'Krize daha dayanıklı kurum yapısı'],
    },
    'stratejik-yonetim-danismanligi': {
        intro: 'Şirketinizin uzun vadeli başarısı için strateji, hedef, performans ve büyüme odaklı kapsamlı yönetim danışmanlığı sunuyoruz.',
        scopes: [
            ['Stratejik Analiz ve Değerlendirme', 'İç ve dış çevre analizleriyle mevcut durumunuzu ve fırsatları ortaya koyarız.'],
            ['Strateji ve Hedef Belirleme', 'Misyon, vizyon ve hedeflerinizi uygulanabilir stratejilere dönüştürürüz.'],
            ['İş Planı ve Yol Haritası', 'Stratejik hedefleri öncelik, aksiyon, zaman ve kaynak planına bağlarız.'],
            ['Performans Yönetimi', 'Hedeflere ulaşımı izlemek için KPI ve raporlama sistemleri kurarız.'],
            ['Büyüme ve Verimlilik Stratejileri', 'Kârlılık, verimlilik ve sürdürülebilir büyüme fırsatlarını değerlendiririz.'],
            ['Sürdürülebilirlik ve Kurumsal Dayanıklılık', 'Değişen koşullara uyum sağlayan yönetim yaklaşımı geliştiririz.'],
        ],
        why: ['Şirketiniz için net bir yön ve öncelik belirler.', 'Kaynaklarınızı en verimli şekilde kullanmanızı sağlar.', 'Riskleri öngörerek proaktif yönetiminize yardımcı olur.', 'Büyüme, kârlılık ve rekabet gücünü artırır.', 'Uzun vadeli, sürdürülebilir başarı için güçlü bir temel oluşturur.'],
        process: ['Mevcut Durum Analizi', 'Strateji Geliştirme', 'Yol Haritası ve Planlama', 'Uygulama Desteği', 'İzleme ve İyileştirme'],
        benefits: ['Net strateji ve odak', 'Sürdürülebilir büyüme', 'Kârlılık ve verimlilik artışı', 'Risklerin etkili yönetimi', 'Daha güçlü rekabet gücü', 'Kalıcı ve dayanıklı iş modeli'],
    },
    'isg-kalite-destegi': {
        intro: 'İş sağlığı ve güvenliği, çevre ve kalite yönetim sistemlerinin kurulumu ve sürdürülebilirliği için işletmenize özel danışmanlık sunuyoruz.',
        scopes: [
            ['İSG Yönetimi Desteği', 'İş sağlığı ve güvenliği uygulamalarını değerlendirir, iyileştirme önerileri sunarız.'],
            ['Çevre Yönetimi Desteği', 'Çevre mevzuatı, atık yönetimi ve çevresel risklerin kontrolünü destekleriz.'],
            ['Kalite Yönetim Sistemleri', 'ISO 9001 ve ilgili standartlara uygun sistemleri kurar ve geliştiririz.'],
            ['Mevzuat ve Uygunluk Kontrolü', 'İSG, çevre ve kalite alanındaki yasal yükümlülükleri takip ederiz.'],
            ['Risk Yönetimi ve Önleyici Faaliyetler', 'Riskleri belirler, analiz eder ve önleyici aksiyonlar planlarız.'],
            ['Sürekli İyileştirme ve Denetim Desteği', 'İç denetim ve performans ölçümüyle sürekli gelişimi destekleriz.'],
        ],
        why: ['Yasal uyum ve güvence altına alınır, ceza ve riskler azalır.', 'Çalışan sağlığı ve güvenliği korunur.', 'Çevresel etkiler yönetilerek sürdürülebilirlik sağlanır.', 'Ürün ve hizmet kalitesi ile müşteri memnuniyeti artar.', 'Kurumsal itibar ve rekabet gücü güçlenir.'],
        process: ['Mevcut Durum Analizi', 'Uygunluk ve Risk Değerlendirmesi', 'İyileştirme ve Uyum Planı', 'Uygulama ve Yaygınlaştırma', 'İzleme ve Sürekli Gelişim'],
        benefits: ['Yasal uyum ve risk azaltma', 'Daha güvenli çalışma ortamı', 'Çevresel sorumluluk ve sürdürülebilirlik', 'Daha yüksek ürün/hizmet kalitesi', 'Operasyonel verimlilik ve maliyet kontrolü', 'Kurumsal itibar ve rekabet avantajı'],
    },
    'kurumsal-dijital-satinalmalar': {
        intro: 'Satın alma süreçlerinizi analiz ederek maliyet, kalite, tedarik güvenliği ve tedarikçi yönetimi odaklı kurumsal çözümler sunuyoruz.',
        scopes: [
            ['Satın Alma Süreç Analizi', 'Mevcut satın alma yapınızı ve ihtiyaçlarınızı uçtan uca değerlendiririz.'],
            ['Tedarikçi Araştırma ve Seçimi', 'Güvenilir tedarikçileri belirler, teklifleri karşılaştırır ve seçim sürecini yönetiriz.'],
            ['Maliyet Analizi ve Optimizasyon', 'Toplam sahip olma maliyetini değerlendirerek tasarruf fırsatları oluştururuz.'],
            ['Sözleşme ve Tedarik Yönetimi', 'Tedarikçi sözleşmelerini, hizmet seviyelerini ve performansı takip ederiz.'],
            ['Lojistik ve Teslimat Planlama', 'Stok, sevkiyat ve teslimat süreçlerini ihtiyaçlarınıza göre planlarız.'],
            ['Sürdürülebilir Satın Alma', 'Çevresel ve sosyal sorumluluk ölçütlerini satın alma kararlarına dahil ederiz.'],
        ],
        why: ['Tedarik maliyetlerinde ölçülebilir tasarruf sağlar.', 'Doğru tedarikçilerle kalite ve süreklilik güvence altına alınır.', 'Satın alma süreçlerinde şeffaflık ve kontrol sağlar.', 'Tedarik risklerini azaltır, operasyonel sürekliliği destekler.', 'Yatırım planlarına esneklik ve verimlilik kazandırır.'],
        process: ['Mevcut Durum Analizi', 'Strateji ve Planlama', 'Tedarikçi Seçimi', 'Uygulama ve Süreç Yönetimi', 'İzleme ve Sürekli İyileştirme'],
        benefits: ['%10-30 maliyet tasarrufu potansiyeli', 'Daha yüksek ürün ve hizmet kalitesi', 'Tedarikçi güvenilirliği ve süreklilik', 'Operasyonel verimlilik', 'Sürdürülebilir ve sorumlu tedarik', 'Odaklanmış ve verimli iş gücü'],
    },
    'teknolojik-satinalmalar': {
        intro: 'İhtiyaçlarınızı doğru analiz ederek işletmenize uygun teknoloji ürün ve hizmetlerinin tedarikini, kurulumunu ve tedarikçi yönetimini profesyonelce gerçekleştiriyoruz.',
        scopes: [
            ['Teknoloji İhtiyaç Analizi', 'İş hedeflerinize uygun donanım, yazılım ve dijital çözüm ihtiyaçlarını belirleriz.'],
            ['Ürün ve Çözüm Seçimi', 'Teknik, operasyonel ve maliyet kriterlerine göre alternatifleri değerlendiririz.'],
            ['Maliyet ve Yatırım Analizi', 'Toplam sahip olma maliyeti ve yatırım geri dönüşünü analiz ederiz.'],
            ['Tedarikçi Yönetimi', 'Güvenilir tedarikçileri seçer, teklif ve hizmet seviyelerini yönetiriz.'],
            ['Kurulum ve Entegrasyon Desteği', 'Satın alınan çözümlerin kurulum ve devreye alma süreçlerini koordine ederiz.'],
            ['Güvenlik ve Süreklilik', 'Veri güvenliği, lisans, yedekleme ve süreklilik ihtiyaçlarını gözetiriz.'],
        ],
        why: ['Doğru teknolojiye doğru maliyetle ulaşmanızı sağlar.', 'Yatırım kararlarında objektif ve uzman bakış sunar.', 'Tedarikçi ve sözleşme risklerini azaltır.', 'Kurulum ve devreye alma sürecini hızlandırır.', 'İş sürekliliği ve veri güvenliğini destekler.'],
        process: ['İhtiyaç Analizi', 'Çözüm ve Tedarik Planı', 'Teklif ve Sözleşme', 'Kurulum ve Entegrasyon', 'İzleme ve Sürekli Destek'],
        benefits: ['Daha etkin ve modern altyapı', 'Operasyonel verimlilik', 'Maliyet kontrolü ve verimlilik', 'Bilgi ve veri güvenliği', 'İş sürekliliği ve kesintisiz operasyon', 'Uzun vadeli sürdürülebilir teknoloji kullanımı'],
    },
    'dijital-altyapi-kurulum': {
        intro: 'İşletmenizin ihtiyaçlarına uygun, güvenli, ölçeklenebilir ve sürdürülebilir dijital altyapı çözümleri sunuyoruz.',
        scopes: [
            ['Altyapı İhtiyaç Analizi', 'Mevcut altyapıyı performans, güvenlik ve kapasite ihtiyaçları açısından inceleriz.'],
            ['Sistem ve Ağ Kurulumu', 'Sunucu, ağ, internet ve iletişim altyapınızı ihtiyaca göre planlarız.'],
            ['Bulut Çözümleri ve Veri Yönetimi', 'Veri depolama, yedekleme ve bulut altyapısı çözümlerini kurgularız.'],
            ['İş Uygulamaları Entegrasyonu', 'İK, ERP ve diğer sistemlerin birlikte çalışmasını destekleriz.'],
            ['Siber Güvenlik ve Erişim Yönetimi', 'Erişim, güvenlik politikaları ve temel koruma çözümlerini yapılandırırız.'],
            ['Kurulum Sonrası Destek ve İzleme', 'Sistem performansını izler, teknik destek ve bakım hizmeti sunarız.'],
        ],
        why: ['Daha güvenli ve kesintisiz bir çalışma ortamı sağlar.', 'İş süreçlerini hızlandırır ve verimliliği artırır.', 'Veri kaybı ve siber riskleri azaltır.', 'Mevcut sistemlerle entegrasyon sağlar.', 'İşletme büyüdükçe ölçeklenebilen altyapı kurar.'],
        process: ['İhtiyaç ve Mevcut Durum Analizi', 'Çözüm Tasarımı', 'Kurulum ve Yapılandırma', 'Test ve Devreye Alma', 'Destek ve Sürekli İzleme'],
        benefits: ['Operasyonel hız ve verimlilik', 'Daha yüksek veri güvenliği', 'Maliyet kontrolü', 'Sistemler arası entegrasyon', 'Ölçeklenebilir ve esnek altyapı', 'Kesintisiz iş sürekliliği'],
    },
    'erp-kurulumlari': {
        intro: 'Sektörünüze ve iş modelinize uygun ERP çözümleriyle süreçlerinizi dijitalleştiriyor, verimliliği ve yönetilebilirliği artırıyoruz.',
        scopes: [
            ['İhtiyaç ve Süreç Analizi', 'Mevcut süreçlerinizi inceleyerek ERP kapsamını ve mimarisini belirleriz.'],
            ['Doğru ERP Çözüm Seçimi', 'İşletmenize uygun ERP yazılımı ve modüllerini değerlendiririz.'],
            ['Kurulum ve Yapılandırma', 'ERP çözümünü şirketinizin ihtiyaçlarına göre kurar ve ayarlarız.'],
            ['Sistem Entegrasyonları', 'ERP sistemini mevcut muhasebe, üretim, stok ve İK sistemleriyle entegre ederiz.'],
            ['Kullanıcı Eğitimi ve Adaptasyon', 'Ekiplerin sisteme hızlı ve etkin uyum sağlamasına yardımcı oluruz.'],
            ['Devreye Alma ve Sürekli Destek', 'Canlı kullanıma geçişi yönetir, teknik destek ve iyileştirme sunarız.'],
        ],
        why: ['Tüm iş süreçlerinizi tek platformda yönetirsiniz.', 'Veriye dayalı, hızlı ve doğru kararlar alırsınız.', 'Operasyonel verimlilik ve iş birliğini artırırsınız.', 'Hata, zaman ve maliyet kayıplarını azaltırsınız.', 'Büyüme için ölçeklenebilir güçlü bir altyapı kazanırsınız.'],
        process: ['İhtiyaç Analizi', 'Çözüm ve Proje Planı', 'Kurulum ve Yapılandırma', 'Eğitim ve Devreye Alma', 'Destek ve Sürekli Gelişim'],
        benefits: ['Süreçlerde uçtan uca dijital yönetim', 'Zaman ve maliyet tasarrufu', 'Tek ve güvenilir veri kaynağı', 'Operasyonel verimlilik ve kontrol', 'Daha etkin ekip ve kaynak yönetimi', 'Ölçeklenebilir ve sürdürülebilir büyüme'],
    },
};

const categoryDefaults = {
    'yonetim-danismanligi': {
        scope: ['Organizasyon ve hedef analizi', 'Süreç tasarımı ve standartlaşma', 'Rol ve sorumluluk netliği', 'Değişim ve uygulama planı', 'Performans göstergeleri', 'Sürekli gelişim ve takip'],
        why: ['Stratejik hedeflerinizi uygulanabilir planlara dönüştürür.', 'Süreçlerde verimlilik ve kurumsal netlik sağlar.', 'Değişim ve büyümeye uyumunuzu güçlendirir.', 'Ölçülebilir sonuçlarla sürdürülebilir gelişim sunar.'],
        process: ['Mevcut Durum Analizi', 'Hedef ve Yol Haritası', 'Çözüm Tasarımı', 'Uygulama ve Takip', 'Ölçüm ve İyileştirme'],
        benefits: ['Daha verimli süreçler', 'Güçlü organizasyon', 'Rekabet gücünde artış', 'Ölçülebilir performans', 'Sürdürülebilir büyüme'],
    },
    'dijital-destek': {
        scope: ['İhtiyaç ve altyapı analizi', 'Teknoloji seçimi ve planlama', 'Satın alma ve tedarik desteği', 'Kurulum ve entegrasyon', 'Kullanıcı eğitimi', 'Güvenlik ve süreklilik'],
        why: ['İşletmenize uygun teknolojiyi seçmenizi sağlar.', 'Yatırım ve uygulama süreçlerini kolaylaştırır.', 'Dijital sistemlerin birbiriyle uyumunu artırır.', 'Güvenli ve sürdürülebilir altyapı kurmanıza destek olur.'],
        process: ['İhtiyaç Analizi', 'Çözüm Tasarımı', 'Kurulum ve Uyarlama', 'Eğitim ve Devreye Alma', 'Takip ve İyileştirme'],
        benefits: ['Operasyonel verimlilik', 'Süreç entegrasyonu', 'Veri güvenliği', 'Ölçeklenebilir altyapı', 'Rekabet avantajı'],
    },
};

const categorySteps = ['İhtiyaç Analizi', 'Mevcut Durum Değerlendirmesi', 'Çözüm ve Aksiyon Planı', 'Uygulama ve Süreç Yönetimi', 'Raporlama ve Gelişimin Takibi'];
const catalogBySlug = Object.fromEntries(serviceCatalog.map((service) => [service.slug, service]));
const checkupTests = {
    'ik-check-up-test': {
        title: 'İşletmenizin İK Sağlığını Hızla Ölçün!',
        label: 'Ücretsiz İK Check-Up Testi',
        description: '10 soruluk kısa testimizle insan kaynakları süreçlerinizin mevcut durumunu değerlendirin, gelişim alanlarınızı görün ve size özel ön değerlendirme raporunu anında alın.',
        duration: '5 Dakika',
        questionCount: 10,
        image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=85',
        features: ['Mevcut Durum Analizi', 'Süreç Olgunluk Değerlendirmesi', 'Gelişim Önerileri', 'Ön Değerlendirme Raporu'],
        areas: ['Organizasyon ve görevler', 'İşe alım ve uyum', 'Performans ve ücret', 'Eğitim ve gelişim', 'Özlük ve mevzuat'],
        questions: [
            { area: 'SGK Bildirimleri', weight: 15, critical: true, prompt: 'SGK işe giriş bildirgelerinin yasal süresinde verildiğini ve doğruluğunu kontrol eden bir sisteminiz var mı?', action: 'Bildirim takvimi, kontrol sorumlusu ve bildirim kayıtlarını gözden geçirin.' },
            { area: 'Fesih ve İşten Ayrılış', weight: 15, critical: true, prompt: 'İşten ayrılışlarda fesih gerekçesi, bildirim, işçilik alacakları ve SGK çıkış kodu birlikte kontrol ediliyor mu?', action: 'Fesih ön kontrolü, kod kontrolü ve son hesap mutabakatı uygulayın.' },
            { area: 'Bordro ve Ücret', weight: 15, critical: true, prompt: 'Puantaj, bordro, banka ödemeleri ve SGK bildirimi arasında aylık mutabakat yapılıyor mu?', action: 'Puantaj-bordro-ödeme ve bildirge eşleştirme kontrolü kurun.' },
            { area: 'Fazla Çalışma', weight: 12, critical: true, prompt: 'Fazla çalışma onayları, çalışma saatleri ve ücret hesaplamaları kayıtlarla doğrulanabiliyor mu?', action: 'Onay, çalışma kaydı ve bordro yansımalarını birlikte kontrol edin.' },
            { area: 'Yıllık İzin', weight: 10, critical: true, prompt: 'Yıllık izin hak edişleri, kullanılan izinler ve kalan bakiyeler belgeli olarak takip ediliyor mu?', action: 'İzin hak ediş tablosu ve çalışan bazında kayıt mutabakatı oluşturun.' },
            { area: 'Özlük Yönetimi', weight: 10, critical: true, prompt: 'Her çalışan için zorunlu kayıtları içeren, güncel ve erişimi kontrollü bir özlük dosyası bulunuyor mu?', action: 'Zorunlu belge kontrol listesi ve periyodik dosya incelemesi uygulayın.' },
            { area: 'İş Sözleşmeleri', weight: 8, critical: false, prompt: 'İş sözleşmeleri ve çalışma koşullarındaki önemli değişiklikler uygun şekilde yazılı kayıt altına alınıyor mu?', action: 'Sözleşme ve değişiklik bildirim süreçlerini standartlaştırın.' },
            { area: 'Veri Güvenliği', weight: 5, critical: false, prompt: 'Çalışanların kişisel verileri için erişim, saklama ve gizlilik kontrolleri uygulanıyor mu?', action: 'Erişim yetkilerini, saklama sürelerini ve veri güvenliği prosedürlerini değerlendirin.' },
            { area: 'Organizasyon Yapısı', weight: 5, critical: false, prompt: 'Organizasyon şeması, görev tanımları ve yetki-sorumluluk sınırları yazılı olarak belirlenmiş mi?', action: 'Güncel organizasyon şeması ve rol tanımları hazırlayın.' },
            { area: 'İK Göstergeleri', weight: 5, critical: false, prompt: 'Personel performansı, çalışan devir oranı ve iş gücü maliyetleri düzenli raporlanıyor mu?', action: 'Düzenli KPI ve yönetim raporlaması tanımlayın.' },
        ],
    },
    'kurumsal-360-check-up': {
        title: 'Kurumsal 360° Check-Up',
        label: 'Kurumsal Değerlendirme Testi',
        description: 'İşletmenizin temel yönetim alanlarını bütüncül biçimde değerlendirin, güçlü yönlerinizi ve gelişim fırsatlarınızı keşfedin.',
        duration: '10 Dakika',
        questionCount: 12,
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=85',
        features: ['Organizasyon ve Yönetim', 'Stratejik Planlama', 'Operasyonel Süreçler', 'Finansal Yönetim', 'İnsan Kaynakları', 'Dijital Dönüşüm'],
        areas: ['Organizasyon ve Yönetim', 'Stratejik Planlama', 'Operasyonel Süreçler', 'Finansal Yönetim', 'İnsan Kaynakları', 'Dijital Dönüşüm'],
        questions: [
            { area: 'Organizasyon ve Yönetim', prompt: 'Organizasyon yapısı, karar yetkileri ve sorumluluklar net biçimde tanımlı mı?' },
            { area: 'Organizasyon ve Yönetim', prompt: 'Yönetim kararları düzenli performans verileri ve tanımlı toplantılarla destekleniyor mu?' },
            { area: 'Stratejik Planlama', prompt: 'Şirketinizin yazılı ve ortaklaşa bilinen orta-uzun vadeli stratejisi var mı?' },
            { area: 'Stratejik Planlama', prompt: 'Stratejik hedefler ölçülebilir göstergelere ve sorumlu kişilere bağlanıyor mu?' },
            { area: 'Operasyonel Süreçler', prompt: 'Temel operasyon süreçleri tanımlı, dokümante edilmiş ve düzenli izleniyor mu?' },
            { area: 'Operasyonel Süreçler', prompt: 'Süreç verimliliği, kalite ve iyileştirme fırsatları düzenli değerlendiriliyor mu?' },
            { area: 'Finansal Yönetim', prompt: 'Bütçe, nakit akışı ve finansal sonuçlar düzenli olarak takip ediliyor mu?' },
            { area: 'Finansal Yönetim', prompt: 'Finansal veriler iş kararları ve yatırım önceliklerini belirlemede kullanılıyor mu?' },
            { area: 'İnsan Kaynakları', prompt: 'İşe alım, performans ve çalışan gelişimi gibi temel İK süreçleriniz yapılandırılmış mı?' },
            { area: 'İnsan Kaynakları', prompt: 'Çalışan bağlılığı, yetkinlik ve ihtiyaçlar düzenli olarak değerlendiriliyor mu?' },
            { area: 'Dijital Dönüşüm', prompt: 'Kullandığınız dijital sistemler temel iş süreçlerinizle entegre çalışıyor mu?' },
            { area: 'Dijital Dönüşüm', prompt: 'Veri güvenliği, yedekleme ve teknoloji ihtiyaçları için güncel planınız var mı?' },
        ],
    },
};
const iconRules = [
    { keywords: ['ihtiyaç ve pozisyon', 'pozisyon'], path: '<circle cx="11" cy="13" r="8"/><circle cx="11" cy="13" r="4"/><path d="m15 9 6-6m-5 0h5v5"/>' },
    { keywords: ['aday araştırma', 'ön eleme'], path: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5M8 10h5m-2.5-2.5v5"/>' },
    { keywords: ['görüşme'], path: '<path d="M20 11.5a8 8 0 0 1-8 8 8.8 8.8 0 0 1-3.5-.7L4 20l1.2-3.3A8 8 0 1 1 20 11.5Z"/><path d="M8 11h.01M12 11h.01M16 11h.01"/>' },
    { keywords: ['sunum'], path: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 21h8m-4-5v5M7 12l3-3 3 2 4-4"/>' },
    { keywords: ['yerleştirme', 'adaptasyon'], path: '<circle cx="9" cy="7" r="4"/><path d="M2 21v-1a7 7 0 0 1 14 0v1m2-7 2 2 4-4"/>' },
    { keywords: ['işe alım', 'seçme ve'], path: '<circle cx="9" cy="7" r="4"/><path d="M2 21v-1a7 7 0 0 1 14 0v1m1-12h5m-2.5-2.5v5"/>' },
    { keywords: ['check-up'], path: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 3V2h6v1m-6 7 2 2 4-4m-6 7h6"/>' },
    { keywords: ['aday', 'kariyer'], path: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2m-5-7 2 2 3-3"/>' },
    { keywords: ['özlük'], path: '<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="10" cy="9" r="2"/><path d="M7 15c.8-1.6 2-2.4 3-2.4s2.2.8 3 2.4m2-5h2m-2 4h2"/>' },
    { keywords: ['izin', 'puantaj', 'devamsız'], path: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18m-13 5 2 2 4-4"/>' },
    { keywords: ['bordro'], path: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M9 6h6m-6 4h6m-6 4h2m-2 4h6"/>' },
    { keywords: ['raporlama', 'rapor'], path: '<path d="M3 20h18M6 16v-5m6 5V5m6 11V9"/><path d="m4 8 5-4 4 3 6-5"/>' },
    { keywords: ['periyodik', 'zaman'], path: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>' },
    { keywords: ['mevzuat', 'yasal', 'hukuk'], path: '<path d="M12 3v18m-7-2h14M5 7h14M7 7l-4 6h8L7 7Zm10 0-4 6h8l-4-6Z"/>' },
    { keywords: ['uyum', 'güven', 'kalite', 'isg', 'sağlık'], path: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>' },
    { keywords: ['mevcut durum'], path: '<path d="M4 4h16v16H4z"/><path d="M8 8h8m-8 4h5m-5 4h8"/><circle cx="18" cy="17" r="3"/><path d="m20.2 19.2 1.8 1.8"/>' },
    { keywords: ['tasarım'], path: '<path d="m15 5 4 4M4 20l4-.8L20 7a2.8 2.8 0 0 0-4-4L4 15l-.8 5Z"/><path d="M13 5 19 11"/>' },
    { keywords: ['veri toplama', 'veri'], path: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v7c0 1.7 3.6 3 8 3s8-1.3 8-3V5m-16 7v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7"/>' },
    { keywords: ['devreye alma'], path: '<path d="M12 2v10"/><path d="M6.2 5.2a9 9 0 1 0 11.6 0"/>' },
    { keywords: ['test'], path: '<path d="M9 3h6m-5 0v7l-5 8a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-8V3"/><path d="M8 15h8"/>' },
    { keywords: ['izleme', 'takip'], path: '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="3"/>' },
    { keywords: ['destek'], path: '<path d="M4 13v-2a8 8 0 0 1 16 0v2"/><path d="M4 13h3v6H6a2 2 0 0 1-2-2v-4Zm16 0h-3v6h1a2 2 0 0 0 2-2v-4Z"/><path d="M12 21h2"/>' },
    { keywords: ['analiz', 'araştırma'], path: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5M8 10h5"/>' },
    { keywords: ['yol haritası'], path: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z"/><path d="M9 3v15m6-12v15"/>' },
    { keywords: ['aksiyon planı'], path: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8m-8 4h3m-3 4h8m-2-5 1.5 1.5L19 10"/>' },
    { keywords: ['hedef', 'strateji', 'planlama', 'seçim'], path: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>' },
    { keywords: ['eğitim', 'yetkinlik', 'öğrenme'], path: '<path d="m2 9 10-5 10 5-10 5L2 9Z"/><path d="M6 11v5c3 3 9 3 12 0v-5m4-2v6"/>' },
    { keywords: ['organizasyon', 'organizasyon yapısı'], path: '<rect x="9" y="2" width="6" height="5" rx="1"/><rect x="2" y="17" width="6" height="5" rx="1"/><rect x="16" y="17" width="6" height="5" rx="1"/><path d="M12 7v5M5 17v-5h14v5"/>' },
    { keywords: ['kurumsallaş', 'kurumsal'], path: '<path d="M3 21h18M5 21V7l7-4 7 4v14M9 10h.01M15 10h.01M9 14h.01M15 14h.01M10 21v-4h4v4"/>' },
    { keywords: ['değişim', 'dönüşüm', 'gelişim'], path: '<path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.5 9A7 7 0 0 1 17 5l3 2M4 17l3 2a7 7 0 0 0 11.5-4"/>' },
    { keywords: ['satın alma', 'tedarik'], path: '<path d="M3 3h2l2.4 12.4a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L22 8H6"/><circle cx="10" cy="21" r="1"/><circle cx="18" cy="21" r="1"/>' },
    { keywords: ['dijital', 'teknoloji'], path: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4m-5-9 3-3 2 2 4-4"/>' },
    { keywords: ['altyapı', 'erp', 'sunucu'], path: '<rect x="3" y="3" width="18" height="8" rx="2"/><rect x="3" y="13" width="18" height="8" rx="2"/><path d="M7 7h.01M7 17h.01m4-10h6m-6 10h6"/>' },
    { keywords: ['süreç', 'uygulama', 'operasyon'], path: '<circle cx="6" cy="5" r="2"/><circle cx="18" cy="19" r="2"/><circle cx="6" cy="19" r="2"/><path d="M6 7v10m0-6c0-3 12-1 12-4V3m0 14v-2"/>' },
    { keywords: ['performans', 'verimlilik', 'ölçüm'], path: '<path d="M3 20a9 9 0 1 1 18 0"/><path d="m12 13 4-4m-8 8h8"/><circle cx="12" cy="13" r="1"/>' },
    { keywords: ['ücret', 'maliyet', 'finans', 'tasarruf'], path: '<circle cx="12" cy="12" r="9"/><path d="M16 8.5c-.7-.8-1.8-1.2-3.2-1.2-1.8 0-3 .8-3 2s1 1.8 3 2.2 3 .9 3 2.3-1.2 2.4-3.2 2.4c-1.4 0-2.7-.5-3.6-1.4M12 5v14"/>' },
    { keywords: ['sistem', 'doküman', 'belge'], path: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 3V2h6v1M8 9h8m-8 4h8m-8 4h5"/>' },
    { keywords: ['danışmanlık', 'ön görüşme'], path: '<path d="M21 11.5a8 8 0 0 1-8 8 8.8 8.8 0 0 1-3.5-.7L4 20l1.2-3.3A8 8 0 1 1 21 11.5Z"/><path d="M8 12h8m-4-4v8"/>' },
    { keywords: ['insan kaynakları', 'çalışan', 'personel'], path: '<circle cx="9" cy="7" r="4"/><path d="M2 21v-1a7 7 0 0 1 14 0v1m3-8v6m-3-3h6"/>' },
    { keywords: ['dış kaynak', 'işe alım'], path: '<circle cx="9" cy="7" r="4"/><path d="M2 21v-1a7 7 0 0 1 14 0v1m3-9 2 2 4-4"/>' },
    { keywords: ['belirleme', 'iyileştirme', 'çözüm'], path: '<path d="M12 3v3m0 12v3M3 12h3m12 0h3m-2.6-6.4-2.1 2.1M7.7 16.3l-2.1 2.1m12.8 0-2.1-2.1M7.7 7.7 5.6 5.6"/><circle cx="12" cy="12" r="5"/>' },
    { keywords: ['entegrasyon'], path: '<path d="M6 4v5a3 3 0 0 0 3 3h6a3 3 0 0 1 3 3v5"/><circle cx="6" cy="3" r="2"/><circle cx="18" cy="21" r="2"/><circle cx="18" cy="15" r="2"/>' },
    { keywords: ['görev', 'sorumluluk'], path: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="m8 10 2 2 4-4m-6 8h8"/>' },
    { keywords: ['büyüme', 'sürdürülebilir'], path: '<path d="M3 17 9 11l4 4 8-9"/><path d="M15 6h6v6"/>' },
    { keywords: ['iletişim', 'bağlılık'], path: '<circle cx="8" cy="8" r="5"/><circle cx="17" cy="16" r="5"/><path d="m4.5 12.5 7 7m-1-15 7 7"/>' },
    { keywords: ['risk'], path: '<path d="m12 3 10 18H2L12 3Z"/><path d="M12 9v5m0 3h.01"/>' },
    { keywords: ['yönetim'], path: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h4m-4 4h10M16 11l2 2 3-3"/>' },
    { keywords: ['stratejik', 'rekabet'], path: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/>' },
    { keywords: ['kalite'], path: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z"/>' },
    { keywords: ['hizmet'], path: '<path d="M4 7h16v13H4zM8 7V5a4 4 0 0 1 8 0v2"/><path d="M9 13h6m-3-3v6"/>' },
];

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    })[character]);
}

function iconForLabel(label, className = 'h-10 w-10') {
    const text = label.toLocaleLowerCase('tr-TR');
    const matchedRule = iconRules.find((rule) => rule.keywords.some((keyword) => text.includes(keyword)));
    const path = matchedRule ? matchedRule.path : '<circle cx="12" cy="12" r="9"/><path d="M12 8v4l3 2"/>';
    return `<svg class="${className} text-[#078b8b]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
}

function serviceUrl(slug) {
    return `hizmetler.html?slug=${encodeURIComponent(slug)}`;
}

function renderHero(title, description, image, categoryTitle) {
    return `
        <section class="relative isolate min-h-[225px] overflow-hidden bg-navy-dark sm:min-h-[255px]">
            <img src="${escapeHtml(image || categories[categoryTitle]?.image || categories['ik-danismanligi'].image)}" alt="" class="absolute inset-0 h-full w-full object-cover object-center">
            <div class="hero-shade absolute inset-0"></div>
            <div class="relative mx-auto flex min-h-[225px] max-w-[1200px] items-center px-6 py-8 sm:min-h-[255px] sm:px-8 lg:px-10">
                <div class="relative z-10 max-w-[590px]">
                    <nav aria-label="Breadcrumb" class="mb-4 flex flex-wrap items-center gap-2 text-[12px] font-medium sm:text-[13px]">
                        <a href="index.html" class="text-slate-300 transition-colors hover:text-teal-accent">Ana Sayfa</a>
                        <span class="text-slate-400" aria-hidden="true">›</span>
                        <a href="hizmetler.html" class="text-slate-300 transition-colors hover:text-teal-accent">Hizmetlerimiz</a>
                        ${categoryTitle ? `<span class="text-slate-400" aria-hidden="true">›</span><a href="${serviceUrl(categoryTitle)}" class="text-slate-300 transition-colors hover:text-teal-accent">${escapeHtml(categories[categoryTitle].shortTitle)}</a>` : ''}
                        ${categoryTitle ? `<span class="text-slate-400" aria-hidden="true">›</span>` : ''}
                        <span aria-current="page" class="font-semibold text-teal-accent">${escapeHtml(title)}</span>
                    </nav>
                    <h1 class="font-heading text-[32px] font-extrabold leading-tight tracking-tight text-white sm:text-[40px] lg:text-[44px]">${escapeHtml(title)}</h1>
                    <div class="mb-3 mt-2.5 h-1 w-16 rounded-full bg-teal-accent"></div>
                    <p class="max-w-[510px] text-[14px] leading-relaxed text-slate-200 sm:text-[15px]">${escapeHtml(description)}</p>
                </div>
            </div>
        </section>`;
}

function renderCategoryCard(service, categorySlug) {
    const url = serviceUrl(service.slug);
    const digital = categorySlug === 'dijital-destek';
    const imageCard = digital
        ? `<div class="relative h-[120px] overflow-hidden rounded-t-2xl"><img src="${escapeHtml(service.image || categories[categorySlug].image)}" alt="" class="h-full w-full object-cover"><span class="absolute bottom-2 left-2 grid h-10 w-10 place-items-center rounded-xl bg-white text-navy shadow">${iconForLabel(service.title, 'h-7 w-7')}</span></div>`
        : `<div class="mb-2 flex justify-center">${iconForLabel(service.title, 'h-12 w-12')}</div>`;
    return `
        <a href="${url}" class="group flex h-full min-h-[164px] flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-[#f7fafb] text-center shadow-card transition-all hover:-translate-y-1 hover:bg-white hover:shadow-card-hover">
            ${imageCard}
            <div class="flex flex-1 flex-col items-center px-2.5 pb-3.5 pt-2.5">
                <h3 class="font-heading text-[14px] font-extrabold leading-tight text-navy">${escapeHtml(service.title)}</h3>
                <p class="mt-2 text-[11px] leading-[1.4] text-slate-700">${escapeHtml(service.summary)}</p>
                <span class="mt-auto pt-3 text-[11px] font-bold text-[#078b8b]">Hizmeti incele →</span>
            </div>
        </a>`;
}

function renderBenefits(title, benefits) {
    const columns = benefits.length > 5 ? 'lg:grid-cols-6' : 'lg:grid-cols-5';
    return `
        <section class="relative overflow-hidden bg-[#062941] py-8 sm:py-10">
            <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_50%,rgba(75,145,158,0.38),transparent_35%),linear-gradient(110deg,#0b3045,#062941_58%,#08243a)]"></div>
            <div class="relative mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-6 px-6 sm:px-8 lg:grid-cols-[230px_1fr] lg:gap-8 lg:px-10">
                <h2 class="border-l-[5px] border-teal-accent pl-4 font-heading text-[22px] font-extrabold leading-tight text-white sm:text-[26px]">${escapeHtml(title)}</h2>
                <ul class="grid grid-cols-1 gap-2 sm:grid-cols-2 ${columns}">
                    ${benefits.map((benefit) => `<li class="flex min-h-[58px] items-center gap-3 rounded-xl bg-white px-3 py-2 text-[12px] font-semibold text-navy shadow-md">${iconForLabel(benefit, 'h-7 w-7 shrink-0')}<span>${escapeHtml(benefit)}</span></li>`).join('')}
                </ul>
            </div>
            <svg class="absolute bottom-0 left-0 h-[24px] w-full sm:h-[32px]" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 15C380 65 980 55 1440 5v55H0Z" fill="#20e3c2" opacity=".8"/><path d="M0 28c440 42 1050 20 1440-10v42H0Z" fill="#081d2c"/></svg>
        </section>`;
}

function renderCategoryPage(slug) {
    const category = categories[slug];
    const services = category.serviceSlugs.map((serviceSlug) => catalogBySlug[serviceSlug]);
    document.title = `${category.shortTitle} | C Level`;
    const columns = slug === 'ik-danismanligi' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-5' : slug === 'dijital-destek' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-6';
    const intro = `
        <section class="bg-white py-9 sm:py-11">
            <div class="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
                <div class="mb-8 text-center">
                    <h2 class="font-heading text-[25px] font-extrabold tracking-tight text-navy sm:text-[30px]">Hizmet Kapsamımız</h2>
                    <div class="title-underline"></div>
                    <p class="mx-auto mt-3 max-w-[760px] text-[13.5px] leading-relaxed text-slate-700 sm:text-[14.5px]">${escapeHtml(category.intro)}</p>
                </div>
                <div class="grid ${columns} gap-4">
                    ${services.map((service) => renderCategoryCard(service, slug)).join('')}
                </div>
            </div>
        </section>`;
    document.getElementById('service-page').innerHTML = renderHero(category.title, category.description, category.image, null) + intro + renderBenefits(category.benefitsTitle, category.benefits);
}

function genericDetail(service) {
    const category = categories[service.category];
    const defaults = categoryDefaults[service.category] || categoryDefaults['ik-danismanligi'];
    const words = service.title.replace(/Hizmetleri|Hizmeti|Desteği|Yönetimi/gi, '').trim();
    return {
        intro: `${service.summary} İhtiyaçlarınıza uygun yaklaşım ve uygulanabilir adımlarla işletmenize kalıcı değer kazandırırız.`,
        scopes: defaults.scope.map((title, index) => [title, `${words} kapsamında ${title.toLocaleLowerCase('tr-TR')} çalışmalarını kurumunuzun ihtiyaçlarına göre planlar ve uygularız.`]),
        why: defaults.why,
        process: defaults.process,
        benefits: defaults.benefits,
        categoryTitle: category.shortTitle,
    };
}

function renderScopeCards(scopes, columns = 'sm:grid-cols-2 lg:grid-cols-3') {
    return `    <div class="grid grid-cols-1 ${columns} gap-4">${scopes.map(([title, description]) => `
        <article class="group flex min-h-[150px] items-start gap-3 rounded-2xl border border-slate-200/80 bg-[#f7fafb] p-4 shadow-card transition-all hover:-translate-y-0.5 hover:bg-white">
        <span class="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#e2f4f3] transition-transform group-hover:scale-105">${iconForLabel(title, 'h-8 w-8')}</span>
            <div><h3 class="font-heading text-[14px] font-extrabold leading-tight text-navy">${escapeHtml(title)}</h3><p class="mt-1.5 text-[11.5px] leading-relaxed text-slate-600">${escapeHtml(description)}</p></div>
        </article>`).join('')}</div>`;
}

function renderProcess(steps) {
    return `<ol class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">${steps.map((step, index) => `
        <li class="relative flex min-h-[128px] flex-col items-center rounded-2xl border border-slate-200/70 bg-gradient-to-br from-[#f4fafb] to-[#e8f4f7] px-3 pb-3 pt-5 text-center">
            <span class="absolute -top-3 grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-[#0da99f] to-[#087d8d] font-heading text-xs font-extrabold text-white shadow">${index + 1}</span>
            ${iconForLabel(step, 'mb-2 h-9 w-9')}
            <span class="font-heading text-[11.5px] font-extrabold leading-tight text-navy">${escapeHtml(step)}</span>
        </li>`).join('')}</ol>`;
}

function renderWhy(title, items) {
    return `<section class="rounded-2xl bg-white p-4 sm:p-5">
        <h2 class="mb-4 border-l-4 border-teal-accent pl-3 font-heading text-[20px] font-extrabold leading-tight text-navy sm:text-[23px]">Neden ${escapeHtml(title)}?</h2>
        <ul class="space-y-2">${items.map((item) => `<li class="flex items-start gap-2.5 rounded-xl bg-[#f1f6f8] px-3 py-2 text-[12px] leading-relaxed text-navy"><span class="mt-0.5 text-[#10a99d]" aria-hidden="true">✓</span><span>${escapeHtml(item)}</span></li>`).join('')}</ul>
    </section>`;
}

function renderConsultationBanner(description) {
    return `<section class="bg-bglight px-4 py-9 sm:px-6 sm:py-12">
        <div class="mx-auto max-w-[1200px] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card">
            <div class="grid lg:grid-cols-[minmax(0,1fr)_360px]">
                <div class="p-6 sm:p-8 lg:p-10">
                    <span class="inline-flex rounded-full bg-teal-soft px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#078b8b]">C Level Ücretsiz Ön Görüşme</span>
                    <h2 class="mt-3 font-heading text-[22px] font-extrabold leading-tight text-navy sm:text-[27px]">İhtiyacınızı birlikte netleştirelim</h2>
                    <p class="mt-2 max-w-[650px] text-[13px] leading-relaxed text-slate-600 sm:text-[14px]">${escapeHtml(description)}</p>
                </div>
                <div class="flex flex-col justify-center gap-5 bg-gradient-to-br from-[#0a2538] to-[#0f4e62] p-6 text-white sm:flex-row sm:items-center sm:justify-between lg:flex-col lg:items-start lg:justify-center lg:p-8">
                    <div class="flex items-center gap-4">
                        <span class="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/10 text-teal-accent">${iconForLabel('Ön Görüşme', 'h-7 w-7')}</span>
                        <div>
                            <span class="block text-[11px] font-semibold uppercase tracking-wide text-teal-accent">20 Dakikalık</span>
                            <span class="mt-0.5 block font-heading text-[15px] font-extrabold">Ücretsiz Ön Görüşme</span>
                        </div>
                    </div>
                    <a href="index.html#footer-cta" class="inline-flex items-center justify-center gap-2 rounded-full bg-teal-accent px-5 py-3 text-[12px] font-extrabold text-navy transition-colors hover:bg-teal-hover sm:shrink-0 lg:w-full">
                        Ön Görüşme Talep Et <span aria-hidden="true">→</span>
                    </a>
                </div>
            </div>
        </div>
    </section>`;
}

function renderServicePage(service) {
    const custom = Object.assign({}, detailContent[service.slug] || genericDetail(service), detailEnhancements[service.slug] || {});
    const category = categories[service.category];
    const pageTitle = service.title;
    document.title = `${pageTitle} | C Level`;

    let content;
    if (service.slug === 'ik-check-up') {
        content = `
            <section class="bg-white py-8 sm:py-10">
                <div class="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
                    <div class="mb-7 text-center">
                        <h2 class="font-heading text-[24px] font-extrabold tracking-tight text-navy sm:text-[29px]">İK Check-Up Hizmetimiz İki Aşamalıdır</h2>
                        <div class="title-underline"></div>
                    </div>
                    <div class="grid grid-cols-1 gap-5 lg:grid-cols-2">
                        ${custom.stages.map((stage, index) => `<article class="rounded-2xl border border-slate-200 bg-gradient-to-br from-[#eef8fb] to-[#e5f4f8] p-5 shadow-card sm:p-6">
                            <div class="flex items-start gap-4"><span class="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#0c9d9c] text-white">${iconForLabel(stage.title, 'h-8 w-8 text-white')}</span>
                            <div><p class="text-[11px] font-bold uppercase tracking-wide text-[#0b9996]">${index === 0 ? 'Ücretsiz' : 'Profesyonel Hizmet'}</p><h3 class="font-heading text-[19px] font-extrabold text-navy">${escapeHtml(stage.title)}</h3><p class="mt-1 text-[12px] leading-relaxed text-slate-700">${escapeHtml(stage.text)}</p></div></div>
                            <ul class="mt-4 space-y-2">${stage.bullets.map((item) => `<li class="flex gap-2 text-[12px] text-navy"><span class="font-bold text-teal-hover">✓</span>${escapeHtml(item)}</li>`).join('')}</ul>
                            <a href="${index === 0 ? serviceUrl('ik-check-up-test') : 'index.html#footer-cta'}" class="mt-4 inline-flex rounded-full border border-navy/30 px-5 py-2 text-xs font-bold text-navy transition-colors hover:bg-navy hover:text-white">${index === 0 ? 'Ön Check-Up Testini Hemen Yap' : 'Detaylı Hizmet İçin Teklif Al'} →</a>
                        </article>`).join('')}
                    </div>
                </div>
            </section>
            <section class="bg-bglight py-8 sm:py-10">
                <div class="mx-auto grid max-w-[1200px] gap-6 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">
                    <div><h2 class="mb-4 border-l-4 border-teal-accent pl-3 font-heading text-xl font-extrabold">Değerlendirme Kapsamımız</h2>${renderScopeCards(custom.scopes, 'sm:grid-cols-2')}</div>
                    <div><h2 class="mb-4 border-l-4 border-teal-accent pl-3 font-heading text-xl font-extrabold">Çalışma Sürecimiz</h2>${renderProcess(custom.process)}</div>
                </div>
            </section>
            ${renderBenefits('İşletmenize Sağladığı Faydalar', custom.benefits)}`;
    } else {
        content = `
            <section class="bg-white py-8 sm:py-10">
                <div class="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
                    <div class="mb-8 text-center">
                        <h2 class="font-heading text-[25px] font-extrabold tracking-tight text-navy sm:text-[30px]">Hizmet Kapsamımız</h2>
                        <div class="title-underline"></div>
                        <p class="mx-auto mt-3 max-w-[760px] text-[13.5px] leading-relaxed text-slate-700 sm:text-[14.5px]">${escapeHtml(custom.intro)}</p>
                    </div>
                    ${renderScopeCards(custom.scopes, service.category !== 'ik-danismanligi' ? 'sm:grid-cols-2 lg:grid-cols-6' : service.slug === 'ik-sistem-kurulumu' ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-2 lg:grid-cols-3')}
                </div>
            </section>
            <section class="bg-bglight py-8 sm:py-10">
                <div class="mx-auto grid max-w-[1200px] gap-5 px-5 sm:px-8 lg:grid-cols-2 lg:gap-8 lg:px-10">
                    ${renderWhy(pageTitle, custom.why)}
                    <div class="rounded-2xl bg-white p-4 sm:p-5"><h2 class="mb-4 border-l-4 border-teal-accent pl-3 font-heading text-[20px] font-extrabold leading-tight text-navy sm:text-[23px]">Çalışma Sürecimiz</h2>${renderProcess(custom.process)}</div>
                </div>
            </section>
            ${renderBenefits('İşletmenize Sağladığı Faydalar', custom.benefits)}`;
    }

    const consultationText = `${service.title} ihtiyaçlarınızı birlikte değerlendirelim, işletmenize uygun yaklaşım ve yol haritasını belirleyelim.`;
    document.getElementById('service-page').innerHTML = renderHero(pageTitle, service.summary, service.image || category.image, service.category) + content + renderConsultationBanner(consultationText);
}

function renderDirectory() {
    document.title = 'Hizmetlerimiz | C Level';
    const cards = Object.entries(categories).map(([slug, category]) => `
        <a href="${serviceUrl(slug)}" class="group rounded-2xl border border-slate-200 bg-[#f7fafb] p-6 text-center shadow-card transition-all hover:-translate-y-1 hover:bg-white hover:shadow-card-hover">
            <span class="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-2xl bg-[#e2f4f3]">${iconForLabel(category.shortTitle, 'h-10 w-10')}</span>
            <h2 class="font-heading text-lg font-extrabold text-navy">${escapeHtml(category.shortTitle)}</h2>
            <p class="mt-2 text-sm leading-relaxed text-slate-600">${escapeHtml(category.description)}</p>
            <span class="mt-4 inline-block text-sm font-bold text-[#078b8b]">Hizmetleri görüntüle →</span>
        </a>`).join('');
    document.getElementById('service-page').innerHTML = `
        ${renderHero('Danışmanlık Hizmetlerimiz', 'İşletmenizin ihtiyaçlarına özel insan, yönetim ve dijital destek çözümlerimizi keşfedin.', categories['ik-danismanligi'].image, null)}
        <section class="py-12 sm:py-16"><div class="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
            <div class="mb-9 text-center"><h2 class="font-heading text-3xl font-extrabold text-navy">Size Uygun Çözümü Keşfedin</h2><div class="title-underline"></div></div>
            <div class="grid grid-cols-1 gap-5 md:grid-cols-3">${cards}</div>
        </div></section>`;
}

function renderCheckupTestPage(testSlug) {
    const test = checkupTests[testSlug];
    document.title = `${test.label} | C Level`;
    const isIkTest = testSlug === 'ik-check-up-test';
    const focusItems = test.features.map((feature) => `
        <li class="flex min-h-[86px] items-center gap-3 border-b border-slate-200 px-3 py-4 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0">
            ${iconForLabel(feature, 'h-10 w-10 shrink-0')}
            <span class="font-heading text-center text-sm font-extrabold leading-tight text-navy">${escapeHtml(feature)}</span>
        </li>`).join('');
    document.getElementById('service-page').innerHTML = `
        <section class="relative isolate overflow-hidden bg-[#071d2c]">
            <div class="absolute inset-y-0 right-0 w-full sm:w-[72%]">
                <img src="${escapeHtml(test.image)}" alt="" class="h-full w-full object-cover object-center">
            </div>
            <div class="absolute inset-0 bg-gradient-to-r from-[#061826] via-[#092235]/95 to-[#092235]/25"></div>
            <div class="relative mx-auto grid min-h-[500px] max-w-[1280px] items-center gap-8 px-5 py-12 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:px-10">
                <div class="max-w-[550px]">
                    <a href="hizmetler.html" class="inline-flex items-center gap-2 rounded-full border border-teal-accent/60 px-4 py-2 text-xs font-bold text-white"><span class="text-teal-accent" aria-hidden="true">✦</span>${escapeHtml(test.label)}</a>
                    <h1 class="mt-5 font-heading text-[36px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-[48px]">${isIkTest ? 'İşletmenizin' : 'Kurumsal'} <span class="text-teal-accent">${isIkTest ? 'İK Sağlığını' : '360°'}</span>${isIkTest ? '<br>' : ' '} ${isIkTest ? 'Hızla Ölçün!' : 'Check-Up'}</h1>
                    <p class="mt-4 max-w-[480px] text-sm leading-relaxed text-slate-200 sm:text-base">${escapeHtml(test.description)}</p>
                    <div class="mt-5 grid max-w-[450px] grid-cols-3 gap-2">
                        <div class="rounded-xl border border-teal-accent/40 bg-navy/70 p-3 text-center"><span class="block text-lg text-teal-accent">◷</span><span class="mt-1 block text-xs font-bold text-white">${escapeHtml(test.duration)}</span></div>
                        <div class="rounded-xl border border-teal-accent/40 bg-navy/70 p-3 text-center"><span class="block text-lg text-teal-accent">◎</span><span class="mt-1 block text-xs font-bold text-white">${isIkTest ? `${test.questionCount} Soru` : '6 Temel Alan'}</span></div>
                        <div class="rounded-xl border border-teal-accent/40 bg-navy/70 p-3 text-center"><span class="block text-lg text-teal-accent">↗</span><span class="mt-1 block text-xs font-bold text-white">100 Puan</span></div>
                    </div>
                    <button id="start-checkup-test" type="button" class="mt-5 inline-flex w-full max-w-[450px] items-center justify-between rounded-full bg-teal-accent px-6 py-4 font-heading text-sm font-extrabold text-navy shadow-btn-teal transition hover:bg-teal-hover sm:text-base">Ücretsiz ${isIkTest ? 'İK Check-Up' : '360° Ön'} Testine Başla <span aria-hidden="true">➜</span></button>
                </div>
                <div class="hidden lg:block"></div>
            </div>
        </section>
        <section class="mx-auto max-w-[1280px] px-4 py-5 sm:px-8 lg:px-10">
            <ul class="grid grid-cols-2 divide-x divide-slate-200 rounded-3xl bg-gradient-to-r from-[#f3f9fc] to-[#e6f4fa] px-2 sm:grid-cols-4 sm:px-4">${focusItems}</ul>
        </section>
        <section class="mx-auto max-w-[1280px] px-4 pb-8 sm:px-8 lg:px-10">
            <a href="${isIkTest ? serviceUrl('ik-check-up') : 'hizmetler.html?slug=yonetim-danismanligi'}" class="flex items-center justify-between gap-4 rounded-full bg-[#eff8fb] px-5 py-4 text-sm font-semibold text-navy transition hover:bg-[#e1f4f4]">
                <span><strong>Bilgilendirme:</strong> Bu test hızlı bir ön değerlendirme sunar. Detaylı analiz ve yol haritası için ${isIkTest ? 'profesyonel İK Check-Up hizmetimizi' : 'uzmanlarımızla kurumsal değerlendirme görüşmesini'} inceleyebilirsiniz.</span>
                <span class="shrink-0 text-xl text-[#078b8b]" aria-hidden="true">›</span>
            </a>
        </section>
        <section id="checkup-quiz" class="hidden bg-[#f4f7f9] px-4 py-10 sm:px-8">
            <div id="checkup-quiz-content" class="mx-auto max-w-[760px]"></div>
        </section>`;

    document.getElementById('start-checkup-test').addEventListener('click', () => {
        const quiz = document.getElementById('checkup-quiz');
        quiz.classList.remove('hidden');
        renderCheckupQuestion(test, 0, []);
        quiz.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
}

function renderCheckupQuestion(test, questionIndex, answers) {
    const quiz = document.getElementById('checkup-quiz');
    const content = document.getElementById('checkup-quiz-content');
    const question = test.questions[questionIndex];
    const progress = Math.round((questionIndex / test.questions.length) * 100);
    const isIkTest = test === checkupTests['ik-check-up-test'];
    const options = isIkTest
        ? [
            { label: 'Evet', description: 'Sistem var ve kayıtlarla doğrulanıyor', value: 1 },
            { label: 'Kısmen', description: 'Uygulama veya kayıtlarda eksiklik var', value: 0.5 },
            { label: 'Hayır / Emin değilim', description: 'Sistem veya kanıt doğrulanamıyor', value: 0 },
        ]
        : [
            { label: 'Henüz uygulanmıyor', value: 0 },
            { label: 'Kısmen uygulanıyor', value: 1 },
            { label: 'Düzenli uygulanıyor', value: 2 },
            { label: 'Ölçülüyor ve sürekli geliştiriliyor', value: 3 },
        ];
    content.innerHTML = `
        <div class="mb-5 flex items-center justify-between text-xs font-bold text-slate-600"><span>${questionIndex + 1} / ${test.questions.length} Soru</span><span>${progress}% tamamlandı</span></div>
        <div class="h-2 overflow-hidden rounded-full bg-slate-200"><div class="h-full rounded-full bg-gradient-to-r from-[#12b89d] to-[#20e3c2]" style="width:${progress}%"></div></div>
        <div class="mt-6 rounded-3xl bg-white p-5 shadow-card sm:p-8">
            <p class="text-xs font-bold uppercase tracking-wide text-[#078b8b]">${escapeHtml(question.area)}${isIkTest ? ` · ${question.weight} puan` : ''}</p>
            <h2 class="mt-2 font-heading text-xl font-extrabold leading-snug text-navy sm:text-2xl">${escapeHtml(question.prompt)}</h2>
            <fieldset class="mt-6 space-y-3"><legend class="sr-only">Yanıtınızı seçin</legend>${options.map((option) => `
                <label class="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 px-4 py-3 text-sm text-navy transition hover:border-[#20b9a2] hover:bg-[#f1fbf9]">
                    <input type="radio" name="checkup-answer" value="${option.value}" class="mt-0.5 h-4 w-4 shrink-0 accent-[#0da99f]" ${answers[questionIndex] === option.value ? 'checked' : ''}>
                    <span><strong class="block">${escapeHtml(option.label)}</strong>${option.description ? `<small class="mt-1 block text-slate-500">${escapeHtml(option.description)}</small>` : ''}</span>
                </label>`).join('')}</fieldset>
            <p id="checkup-answer-error" class="mt-3 hidden text-sm font-semibold text-rose-700" role="alert">Devam etmek için bir yanıt seçin.</p>
            <div class="mt-6 flex justify-between gap-3">
                <button id="checkup-back" type="button" class="rounded-full border border-slate-300 px-5 py-3 text-sm font-bold text-navy ${questionIndex === 0 ? 'invisible' : ''}">Geri</button>
                <button id="checkup-next" type="button" class="rounded-full bg-navy px-6 py-3 text-sm font-bold text-white transition hover:bg-[#12445e]">${questionIndex === test.questions.length - 1 ? 'Sonucu Gör' : 'Devam Et'} →</button>
            </div>
        </div>`;
    document.getElementById('checkup-back').addEventListener('click', () => renderCheckupQuestion(test, questionIndex - 1, answers));
    document.getElementById('checkup-next').addEventListener('click', () => {
        const selected = content.querySelector('input[name="checkup-answer"]:checked');
        if (!selected) {
            document.getElementById('checkup-answer-error').classList.remove('hidden');
            return;
        }
        answers[questionIndex] = Number(selected.value);
        if (questionIndex + 1 < test.questions.length) {
            renderCheckupQuestion(test, questionIndex + 1, answers);
        } else {
            renderCheckupResult(test, answers);
        }
    });
}

function renderCheckupResult(test, answers) {
    if (test === checkupTests['ik-check-up-test']) {
        const score = test.questions.reduce((total, question, index) => total + question.weight * answers[index], 0);
        const category = score >= 85
            ? 'Güçlü kontrol yapısı'
            : score >= 70
                ? 'Geliştirilmeye açık'
                : score >= 50
                    ? 'Öncelikli iyileştirme ihtiyacı'
                    : 'Kapsamlı ön inceleme ihtiyacı';
        const criticalFlags = test.questions.filter((question, index) => question.critical && answers[index] < 1);
        const recommendations = test.questions
            .map((question, index) => ({ ...question, answer: answers[index], lost: question.weight * (1 - answers[index]) }))
            .filter((question) => question.lost > 0)
            .sort((a, b) => b.lost - a.lost)
            .slice(0, 5);
        const content = document.getElementById('checkup-quiz-content');
        content.innerHTML = `
            <div class="rounded-3xl bg-white p-6 shadow-card sm:p-9">
                <p class="text-xs font-bold uppercase tracking-[.18em] text-[#078b8b]">Ön Değerlendirme Sonucunuz</p>
                <div class="mt-4 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
                    <div><div class="font-heading text-5xl font-extrabold text-navy">${Number(score.toFixed(1)).toLocaleString('tr-TR')}<span class="text-xl text-slate-400"> / 100</span></div><h2 class="mt-2 font-heading text-xl font-extrabold text-navy">${category}</h2></div>
                </div>
                <div class="mt-5 h-3 overflow-hidden rounded-full bg-slate-100"><div class="h-full rounded-full bg-[#18b9a4]" style="width:${score}%"></div></div>
                <div class="mt-6 rounded-xl ${criticalFlags.length ? 'border-l-4 border-[#c45e3e] bg-[#fff4ed]' : 'border-l-4 border-[#189a8f] bg-[#e9f6f1]'} p-4">
                    <strong class="text-sm text-navy">${criticalFlags.length ? `⚠ ${criticalFlags.length} kritik kontrol alanında eksiklik veya belirsizlik beyan edildi.` : 'Kritik kontrol alanlarında beyan edilen eksiklik yok.'}</strong>
                    <p class="mt-1 text-xs text-slate-600">${criticalFlags.length ? criticalFlags.map((question) => question.area).join(' · ') : 'Bu sonuç mevzuata tam uygunluk anlamına gelmez.'}</p>
                </div>
                <h3 class="mt-7 font-heading text-lg font-extrabold text-navy">Öncelikli Gelişim Alanları</h3>
                <div class="mt-3 space-y-3">${recommendations.length ? recommendations.map((question) => `
                    <div class="rounded-xl bg-[#f2f7f8] p-4"><strong class="block text-sm text-navy">${escapeHtml(question.area)} · ${question.answer === 0 ? 'Öncelikli kontrol' : 'Geliştirme alanı'}</strong><p class="mt-1 text-xs leading-relaxed text-slate-600">${escapeHtml(question.action)}</p></div>
                `).join('') : '<div class="rounded-xl bg-[#f2f7f8] p-4 text-sm text-navy">Tüm sorulara “Evet” yanıtı verilmiş. Düzenli iç kontrol ve mevzuat takibi yine de önemlidir.</div>'}</div>
                <p class="mt-6 text-xs leading-relaxed text-slate-500">Bu puan, verdiğiniz yanıtlara ve C Level ön tarama ağırlıklarına göre hesaplanmıştır. Yanıtlarınız sunucuya gönderilmez. Bu sonuç mevzuata tam uygunluk, kesin risk skoru veya yaptırım tahmini değildir.</p>
                <a href="${serviceUrl('ik-check-up')}" class="mt-6 inline-flex rounded-full bg-teal-accent px-6 py-3 text-sm font-extrabold text-navy transition hover:bg-teal-hover">Profesyonel İK Check-Up Hizmetini İncele →</a>
                <button id="checkup-retry" type="button" class="mt-4 block w-full text-sm font-semibold text-[#078b8b] underline underline-offset-4">Testi yeniden başlat</button>
            </div>`;
        document.getElementById('checkup-retry').addEventListener('click', () => renderCheckupQuestion(test, 0, []));
        document.getElementById('checkup-quiz').scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
    }

    const areaTotals = {};
    test.questions.forEach((question, index) => {
        if (!areaTotals[question.area]) areaTotals[question.area] = { score: 0, count: 0 };
        areaTotals[question.area].score += answers[index];
        areaTotals[question.area].count += 1;
    });
    const score = Math.round((answers.reduce((total, answer) => total + answer, 0) / (answers.length * 3)) * 100);
    const resultTitle = score >= 80 ? 'Güçlü bir temel' : score >= 55 ? 'Gelişim için iyi bir başlangıç' : 'Öncelikli gelişim fırsatları';
    const resultText = score >= 80
        ? 'Temel uygulamalarınız güçlü görünüyor. Bu yapıyı düzenli ölçüm ve sürekli iyileştirmeyle destekleyin.'
        : score >= 55
            ? 'Bazı süreçleriniz oturmuş; öncelikli gelişim alanlarını belirleyip uygulamaları standartlaştırabilirsiniz.'
            : 'Yanıtlarınız, süreçlerin gözden geçirilmesi ve önceliklendirilmiş bir gelişim planı oluşturulması için fırsat olduğunu gösteriyor.';
    const content = document.getElementById('checkup-quiz-content');
    content.innerHTML = `
        <div class="rounded-3xl bg-white p-6 text-center shadow-card sm:p-9">
            <p class="text-xs font-bold uppercase tracking-[.18em] text-[#078b8b]">Ön Değerlendirme Sonucunuz</p>
            <div class="mx-auto mt-4 grid h-32 w-32 place-items-center rounded-full border-[10px] border-[#d9f4f0] bg-navy font-heading text-4xl font-extrabold text-teal-accent">${score}<span class="text-lg">/100</span></div>
            <h2 class="mt-5 font-heading text-2xl font-extrabold text-navy">${resultTitle}</h2>
            <p class="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-600">${resultText}</p>
            <div class="mt-7 space-y-4 text-left">${Object.entries(areaTotals).map(([area, result]) => {
                const areaScore = Math.round((result.score / (result.count * 3)) * 100);
                return `<div><div class="mb-1 flex justify-between gap-3 text-xs font-semibold text-navy"><span>${escapeHtml(area)}</span><span>${areaScore}/100</span></div><div class="h-2 overflow-hidden rounded-full bg-slate-100"><div class="h-full rounded-full bg-[#18b9a4]" style="width:${areaScore}%"></div></div></div>`;
            }).join('')}</div>
            <p class="mt-6 text-xs leading-relaxed text-slate-500">Bu sonuç yanıtlarınıza dayalı bilgilendirme amaçlı bir ön değerlendirmedir; profesyonel danışmanlık veya mevzuat denetimi yerine geçmez.</p>
            <a href="${test === checkupTests['ik-check-up-test'] ? serviceUrl('ik-check-up') : 'index.html#footer-cta'}" class="mt-6 inline-flex rounded-full bg-teal-accent px-6 py-3 text-sm font-extrabold text-navy transition hover:bg-teal-hover">${test === checkupTests['ik-check-up-test'] ? 'Profesyonel İK Check-Up Hizmetini İncele' : 'Ücretsiz Görüşme Talep Et'} →</a>
            <button id="checkup-retry" type="button" class="mt-4 block w-full text-sm font-semibold text-[#078b8b] underline underline-offset-4">Testi yeniden başlat</button>
        </div>`;
    document.getElementById('checkup-retry').addEventListener('click', () => renderCheckupQuestion(test, 0, []));
    document.getElementById('checkup-quiz').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderNotFound() {
    document.title = 'Sayfa Bulunamadı | C Level';
    document.getElementById('service-page').innerHTML = `
        <section class="mx-auto max-w-[800px] px-6 py-20 text-center">
            <h1 class="font-heading text-3xl font-extrabold text-navy">Hizmet sayfası bulunamadı</h1>
            <p class="mt-3 text-slate-600">Aradığınız hizmet bağlantısı geçersiz veya kaldırılmış olabilir.</p>
            <a href="hizmetler.html" class="mt-6 inline-flex rounded-full bg-teal-accent px-6 py-3 font-bold text-navy">Tüm hizmetleri görüntüle</a>
        </section>`;
}

const mobileMenuButton = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
mobileMenuButton.addEventListener('click', () => {
    const isExpanded = mobileMenuButton.getAttribute('aria-expanded') === 'true';
    mobileMenuButton.setAttribute('aria-expanded', String(!isExpanded));
    mobileMenu.classList.toggle('hidden', isExpanded);
});
mobileMenu.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
        mobileMenu.classList.add('hidden');
        mobileMenuButton.setAttribute('aria-expanded', 'false');
    }
});

const slug = new URLSearchParams(window.location.search).get('slug');
if (!slug) {
    renderDirectory();
} else if (checkupTests[slug]) {
    renderCheckupTestPage(slug);
} else if (categories[slug]) {
    renderCategoryPage(slug);
} else if (catalogBySlug[slug]) {
    renderServicePage(catalogBySlug[slug]);
} else {
    renderNotFound();
}
