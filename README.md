# BMH231 Kavram Sözlüğü

Yozgat Bozok Üniversitesi Bilgisayar Mühendisliği – **BMH231 Web Programlama** (2026–2027 Güz) Final Projesi.

## Canlı Site

- **GitHub Pages:** [https://berillklc.github.io/bmh231-sozluk/](https://berillklc.github.io/bmh231-sozluk/)

## Proje Özellikleri

- **Dinamik Veri Çekme:** Kavramlar `kavramlar.json` dosyasından `fetch` (`async/await`, `response.ok` kontrolü ve `try/catch`) ile çekilir; yüklenme ve hata durumları kullanıcıya gösterilir.
- **DOM Üretimi:** Kartlar `document.createElement` ve `textContent` ile dinamik olarak oluşturulur.
- **Türkçe Uyumlu Arama:** Terim ve tanımlarda büyük/küçük harf duyarsız (`toLocaleLowerCase("tr")`) anlık arama yapılır; toplam sonuç sayısı ve "sonuç yok" uyarısı gösterilir.
- **Hafta Süzgeci:** Hafta düğmeleriyle filtreleme yapılabilir; arama kutusu ile birlikte çalışır.
- **İçerik:** Derste işlenen haftalardan toplam 30 kavram, özgün tanım ve örnekler içerir.
- **Ek Özellik (Açık/Koyu Tema):** Üst kısımdaki düğme ile açık ve koyu tema arasında geçiş (`classList.toggle`) yapılabilir.

## Geliştirici

- **Ad Soyad:** Beril Kılcı
- **Öğrenci No:** 16008125068
