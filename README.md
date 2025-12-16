## React Native Lab 11 – Profiles App

## Öğrenci Bilgileri
- Ad Soyad: Berk Hakan Yılmaz
- Öğrenci Numarası: 240404803


## Proje Açıklaması:

Bu çalışma, React Native (Expo) kullanılarak geliştirilmiş bir mobil uygulamayı kapsamaktadır.
Uygulama, yerel ortamda çalışan bir Express.js API üzerinden profil verilerini çekmekte, bu verileri sayfalanmış (pagination) bir liste halinde kullanıcıya sunmakta ve seçilen profil için ayrıntı (detail) ekranı sağlamaktadır.

Bu laboratuvar uygulaması kapsamında aşağıdaki konular ele alınmıştır:

- API entegrasyonu

- Asenkron veri işlemleri

- Sayfalama (pagination) mekanizması

- Ekranlar arası yönlendirme (navigation)

- Ortam değişkenlerinin (.env) kullanımı

- Hata yönetimi (error handling)

## Kullanılan Teknolojiler

## Backend

- Node.js

- Express.js

## Frontend

- React Native

- Expo

- Axios

- React Navigation

## Backend Kurulumu (Express API)

Backend sunucusu, node server.js komutu kullanılarak çalıştırılmaktadır.

## Frontend Kurulumu

Uygulamanın API bağlantısı, .env dosyası içerisinde tanımlanan aşağıdaki ortam değişkeni üzerinden yapılmaktadır:

EXPO_PUBLIC_API_BASE_URL=http://<192.x.x.x.x>:

## IP Yapılandırması

React Native uygulaması, Express API’ye .env dosyasında belirtilen IP adresi üzerinden bağlanmaktadır.
Bu yapılandırmada localhost kullanılmamaktadır.

Uygulamanın doğru şekilde çalışabilmesi için mobil cihaz ve bilgisayarın aynı Wi-Fi ağına bağlı olması gerekmektedir.
