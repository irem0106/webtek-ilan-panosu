# Web Teknolojileri Dönem Ödevi - Staj ve İş İlanı Panosu

**Adı Soyadı:** İrem Aydınlı  
**Canlı Site (GitHub Pages):** https://irem0106.github.io/webtek-ilan-panosu/  
**GitHub Deposu:** https://github.com/irem0106/webtek-ilan-panosu  

---

## Adım Adım Yapılan Çalışmalar

- **Adım 0 (Depo ve Yayın):** `webtek-ilan-panosu` isimli public GitHub deposu oluşturuldu, temelde bir `index.html` eklenerek GitHub Pages yayını aktifleştirildi.
- **Adım 1 (Anlamsal İskelet):** HTML5 `header`, `nav`, `main` (iki `section`), `footer` anlamsal ögeleri ve gerekli `#durum`, `#ilanlar` alanları kuruldu.
- **Adım 2 (Başvuru Formu):** HTML5 doğrulama öznitelikleri (pattern, required, email vb.) içeren `#basvuru` formu hazırlandı ve `form.js` ile sayfa yenilenmeden form iletisi yönetildi.
- **Adım 3 (Tema):** Öğrenci numarama özel hesaplanan renk tonu (`--ton: 59;`) ile CSS özel değişkenleri tanımlandı ve `stil.css` dosyası bağlandı.
- **Adım 4 (Duyarlı Izgara):** İlan kartları için mobil görünümde tek sütun (375px), geniş ekranlarda (768px+) 2 sütunlu CSS Grid mimarisi oluşturuldu.
- **Adım 5 (İlan Verileri):** `ilanlar.json` dosyasına 9 ve 10 ID'li iki yeni ilan eklendi, JavaScript ile `fetch` edilerek ilan kartları üretildi.
- **Adım 6 (Süzgeç ve Arama):** `#alan` seçim kutusu ve `#arama` metin kutusu ile ilanlar büyük/küçük harf duyarsız filtrelendi; sonuç bulunamadığında durum `"bos"` moduna geçirildi.
- **Adım 7 (Başvuracaklarım & Storage):** Olay delegasyonu (event delegation) ile `.basvur` düğmelerine tıklama özelliği kazandırıldı, seçilen ilanlar `localStorage`'da saklandı ve `#liste-sayisi` sayacı dinamik güncellendi.
- **Adım 8 (ES Modülleri):** Veri çekme mantığı `veri.js` modülüne taşındı (`export async function ilanlariGetir`), `app.js` içerisine `import` edildi ve HTML betik etiketi `type="module"` olarak güncellendi.

---

## Yapay Zekâ Kullanımı
Proje geliştirme sürecinde yapay zekâ kod yapısının modüler ES modüllerine dönüştürülmesi, CSS Grid responsive kurallarının kontrolü ve Git commit adımlarının düzenli takibinde bir danışman olarak kullanılmıştır. Tüm kodlar ve ekran denetimleri incelenerek projeye dahil edilmiştir.