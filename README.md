# C Level içerik yönetimi

Site metinleri, İK Radar yazıları ve Mevzuat yazıları Node.js/Express API'si üzerinden sunulur; yönetilen içerik MongoDB'de saklanır.

## Kurulum

1. Node.js 18+ ve MongoDB'yi kurup MongoDB hizmetini başlatın.
2. Proje klasöründe `npm install` çalıştırın.
3. `.env.example` dosyasını `.env` olarak kopyalayın. `ADMIN_PASSWORD` için en az 12 karakterli bir parola, `AUTH_SECRET` için en az 32 karakterli rastgele bir değer girin. MongoDB Atlas kullanıyorsanız `MONGODB_URI` alanına Atlas bağlantı URI'nizi yerel `.env` dosyasına girin; bu dosyayı paylaşmayın. İsterseniz `PORT` değerini değiştirin.
4. `npm start` ile siteyi başlatın ve `http://localhost:3000/admin` adresinden yönetici girişi yapın.

Yönetim ekranında önizlemedeki metinlere tıklayarak sayfa metinlerini düzenleyebilir, İK Radar yazılarını ve Mevzuat sayfalarının öne çıkan/güncel/popüler yazılarını ekleyip silebilirsiniz. Yazı başlığı, kategori, tarih, etiket, görsel, özet ve içerik blokları düzenlenebilir. Ana sayfadaki öne çıkan yazılar Radar editöründeki “Ana sayfada göster” seçimiyle belirlenir; en fazla üç yazı seçilebilir. Radar blok türleri başlık, paragraf, liste ve alıntıdır.

Değişiklikleri yayına almadan önce HTTPS kullanın ve `.env` dosyasını paylaşmayın. MongoDB erişim bilgileri açığa çıktıysa Atlas'ta parolayı yenileyin ve yeni URI'yi yalnızca `.env` dosyasına koyun. Statik HTML dosyalarını `file://` ile açmak yerine uygulamayı Node.js sunucusu üzerinden çalıştırın.
