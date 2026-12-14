# Satranç Liderleri ♟️

BSM447 Mobil Uygulama Geliştirme dönem ödevi. React Native + Expo ile yapılmış, üç ekranlı bir uygulama: **Liste → Detay → Kaydedilenler**.

| | |
|---|---|
| **Öğrenci no** | G231210062 |
| **Konu** | K16 · Satranç Liderleri (Chess.com Public API) |
| **Varyant** | a · Blitz (`live_blitz` dizisi) |
| **Ek kural** | 1 · Aşağı çekince yenileme |
| **Kalıcı veri yöntemi** | AsyncStorage (`@react-native-async-storage/async-storage`) |
| **APK** | [APK'yı indir (Expo EAS Build)](https://expo.dev/accounts/seymaeeroglu/projects/bsm447-odev-G231210062/builds/945399e0-6f4b-450e-bd62-b0f04103ba01) |
| **Ekran kaydı (≤1 dk)** | [Ekran kaydını izle (Google Drive)](https://drive.google.com/file/d/1hD3GfBB82BZIMLmLp_L5jdKUM8UrZJiU/view?usp=sharing) |

## Ekran görüntüleri

| Liste | Detay | Kaydedilenler |
|---|---|---|
| ![Liste](ekran-goruntuleri/liste.png) | ![Detay](ekran-goruntuleri/detay.png) | ![Kaydedilenler](ekran-goruntuleri/kaydedilenler.png) |

## Ekranlar

- **Liste:** Veri `https://api.chess.com/pub/leaderboards` adresinden `fetch` + `useEffect` ile çekilir. `FlatList` ile sıra, avatar, kullanıcı adı ve puan gösterilir (anahtar: `player_id`). Üstteki arama kutusu listeyi büyük/küçük harfe duyarsız süzer. Liste aşağı çekilince veri yeniden çekilir (ek kural 1). Yükleniyor göstergesi ve hata mesajı vardır.
- **Detay:** Seçilen oyuncu `route.params` ile gelir. Ad, unvan, ülke (adresin son iki harfinden bayrak emojisi), trend (`trend_score.direction` için ↑/↓) ve profil adresi gösterilir. "Kaydet / Kaydedilenlerden çıkar" düğmesi buradadır.
- **Kaydedilenler:** Kaydedilen oyuncular AsyncStorage'dan okunur; uygulama kapatılıp açılınca yerinde durur. Bir kayda dokununca aynı Detay ekranı açılır.

## Kullanılanlar

Expo SDK 58 · React Navigation (Bottom Tab + Native Stack) · AsyncStorage

## Çalıştırma

```
npm install
npx expo start
```
