# Mermaid + Vue + MongoDB + Playwright Projesi

Bu proje, modern web teknolojilerini kullanarak geliştirilmiş, dokümantasyonu kodun içinde yaşayan ve uçtan uca (E2E) test otomasyonuna sahip örnek bir uygulamadır. 

Temel amacı: **Mermaid.js** kullanarak proje mimarisini, veritabanı şemasını ve kullanıcı akışlarını hem dokümantasyon hem de uygulama içinde görselleştirmek; **Playwright** ile de bu akışların sağlamlığını test etmektir.

## 🛠 Kullanılan Teknolojiler ve Amaçları

| Teknoloji | Kullanım Amacı | Neden Seçildi? |
|-----------|----------------|----------------|
| **Vue 3 + Vite** | Frontend (Arayüz) | Composition API ile modüler yapı, Vite ile hızlı geliştirme ortamı. |
| **Node.js + Express** | Backend (API) | Hızlı REST API geliştirme, JavaScript ekosistemi ile tam uyum. |
| **MongoDB + Mongoose** | Veritabanı | Esnek JSON tabanlı veri yapısı, şema yönetimi kolaylığı. |
| **Mermaid.js** | Dokümantasyon & Görselleştirme | "Diagram as Code" yaklaşımıyla mimariyi ve akışları kodla yönetebilmek. |
| **Playwright** | E2E Test Otomasyonu | Modern web uygulamalarını tarayıcı üzerinde gerçek kullanıcı gibi test edebilmek. |

## 🚀 Özellikler

- **Canlı Mimari Dokümantasyonu**: Proje mimarisi ve DB şeması, kodun içinde Mermaid diyagramları olarak saklanır ve arayüzde canlı olarak render edilir.
- **Kullanıcı Yönetimi (CRUD)**: Tam fonksiyonel kullanıcı ekleme, listeleme arayüzü ve API'si.
- **İnteraktif Playground**: Kendi Mermaid diyagramlarınızı yazıp anlık olarak görebileceğiniz bir deneme alanı.
- **Otomatik Testler**: Kullanıcı oluşturma akışını ve diyagramların render olup olmadığını kontrol eden Playwright testleri.

## 📦 Kurulum

Projeyi lokalinizde çalıştırmak için aşağıdaki adımları izleyin.

### 1. Backend Kurulumu

MongoDB'nin çalıştığından emin olun (Lokal veya Atlas).

```bash
cd backend
npm install
```

`.env` dosyasını oluşturun:

```text
MONGODB_URI=mongodb://localhost:27017/mermaid-vue
PORT=3000
```

Sunucuyu başlatın:

```bash
npm run dev
```
*(http://localhost:3000 adresinde çalışacaktır)*

### 2. Frontend Kurulumu

Yeni bir terminal açın:

```bash
cd frontend
npm install
npm run dev
```
*(http://localhost:5173 adresinde çalışacaktır)*

## 🧪 Testleri Çalıştırma (Playwright)

Projenin sağlıklı çalıştığını doğrulamak için uçtan uca testleri çalıştırabilirsiniz.
(Backend sunucusunun çalışır durumda olduğundan emin olun).

```bash
cd frontend
npx playwright test
```

Testleri görsel arayüz ile izlemek için:

```bash
npx playwright test --ui
```

## 📚 Dokümantasyon

Projenin detaylı teknik dokümantasyonu `docs/` klasöründe yer almaktadır:

- [Mimari ve Akış Diyagramları](./docs/ARCHITECTURE.md) (UI Flow, Component Hiyerarşisi)
- [Veritabanı Şeması](./docs/DATABASE.md) (ER Diyagramları)

---
*Bu proje, AI destekli pair-programming oturumunda geliştirilmiştir.*
