# isobeat

[![Claude Code skill](https://img.shields.io/badge/Claude_Code-skill-D97757?logo=claude&logoColor=white)](skills/isobeat/SKILL.md)
![Android](https://img.shields.io/badge/Android-3DDC84?logo=android&logoColor=white)
![iOS](https://img.shields.io/badge/iOS-000000?logo=apple&logoColor=white)
[![Sürüm](https://img.shields.io/github/v/tag/ardakazanci/isobeat?label=s%C3%BCr%C3%BCm&color=2f6be0)](https://github.com/ardakazanci/isobeat/tags)
[![MIT lisansı](https://img.shields.io/github/license/ardakazanci/isobeat?label=lisans&color=2f6be0)](LICENSE)
[![GitHub üzerinden destek ol](https://img.shields.io/badge/Sponsor-EA4AAA?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/ardakazanci)
[![Buy Me a Coffee ile destek ol](https://img.shields.io/badge/Buy_Me_a_Coffee-Destek-FFDD00?logo=buymeacoffee&logoColor=000000)](https://buymeacoffee.com/ardakazanci)

[English](README.md)

Bu iş blogumdaki diyagramlarla başladı: bir Android ya da iOS uygulamasının içinde ne olduğunu gösteren küçük, hareketli çizimler. Burada 20 tanesi var. Bir de onları kendi yazına uyarlayan bir Claude Code skill’i.

<img src="gallery/tr/cache-first.svg" width="640" alt="Ekran veritabanından okur, ağ yalnızca veritabanını günceller">

Hepsi düz SVG dosyası. README’ye ya da blog yazısına koyduğunda oynar, açık temada da koyu temada da.

## Kullanım

Claude Code skill’i olarak:

```bash
git clone https://github.com/ardakazanci/isobeat.git
mkdir -p ~/.claude/skills && cp -R isobeat/skills/isobeat ~/.claude/skills/
```

Sonrasında “bu yazıya, ekran dönünce ViewModel’in neden yaşadığını gösteren bir diyagram ekle” demen yeterli.

İstersen Claude’u hiç karıştırmadan komutu kendin çalıştır. Node 20 gerekiyor.

```bash
cd isobeat/skills/isobeat
node scripts/render.mjs cache-first --lang tr --out cache-first.svg
```

Metinler Türkçe ve İngilizce geliyor. Değiştirmek için `--words` çıktısını kaydet, düzenle, `--text` ile geri ver.

## Diyagramlar

<p align="center">
<img src="gallery/tr/recomposition.svg" width="49%" alt="Arayüzün hangi parçaları yeniden çalışır?">
<img src="gallery/tr/push.svg" width="49%" alt="Bildirim telefona nasıl ulaşır?">
</p>
<p align="center">
<img src="gallery/tr/back-stack.svg" width="49%" alt="Geri nereye götürür?">
<img src="gallery/tr/offline-sync.svg" width="49%" alt="Çevrimdışı yapılan değişikliklere ne olur?">
</p>

Mavi çalışıyor, açık mavi bekliyor, yeşil bitti, gri bırakıldı, kırmızı başarısız oldu. 20 diyagramın hepsi aşağıda, konularına göre.

<details>
<summary>State ve arayüz</summary>

Bir basış nasıl yeni ekrana dönüşür? `state-flow`

<img src="gallery/tr/state-flow.svg" width="560" alt="Bir basış nasıl yeni ekrana dönüşür?">

Arayüzün hangi parçaları yeniden çalışır? `recomposition`

<img src="gallery/tr/recomposition.svg" width="560" alt="Arayüzün hangi parçaları yeniden çalışır?">

Hangi state ne kadar yaşar? `state-scope`

<img src="gallery/tr/state-scope.svg" width="560" alt="Hangi state ne kadar yaşar?">

</details>

<details>
<summary>Yaşam döngüsü</summary>

Ekran yeniden kurulunca ne yaşar? `config-change`

<img src="gallery/tr/config-change.svg" width="560" alt="Ekran yeniden kurulunca ne yaşar?">

Sistem uygulamayı sonlandırınca ne geri gelir? `process-death`

<img src="gallery/tr/process-death.svg" width="560" alt="Sistem uygulamayı sonlandırınca ne geri gelir?">

Ekran kapanınca ne durur? `cancellation`

<img src="gallery/tr/cancellation.svg" width="560" alt="Ekran kapanınca ne durur?">

Kapanan ekran neden hâlâ bellekte? `memory-leak`

<img src="gallery/tr/memory-leak.svg" width="560" alt="Kapanan ekran neden hâlâ bellekte?">

</details>

<details>
<summary>Gezinme ve sistem</summary>

Geri nereye götürür? `back-stack`

<img src="gallery/tr/back-stack.svg" width="560" alt="Geri nereye götürür?">

Bağlantıyla açılan ekranın altında ne var? `deep-link`

<img src="gallery/tr/deep-link.svg" width="560" alt="Bağlantıyla açılan ekranın altında ne var?">

Bildirim telefona nasıl ulaşır? `push`

<img src="gallery/tr/push.svg" width="560" alt="Bildirim telefona nasıl ulaşır?">

İzin ne zaman istenmeli? `permission`

<img src="gallery/tr/permission.svg" width="560" alt="İzin ne zaman istenmeli?">

</details>

<details>
<summary>Veri</summary>

Veri nereden okunur? `cache-first`

<img src="gallery/tr/cache-first.svg" width="560" alt="Veri nereden okunur?">

Çevrimdışı yapılan değişikliklere ne olur? `offline-sync`

<img src="gallery/tr/offline-sync.svg" width="560" alt="Çevrimdışı yapılan değişikliklere ne olur?">

Beğeni neden sunucudan önce görünür? `optimistic-update`

<img src="gallery/tr/optimistic-update.svg" width="560" alt="Beğeni neden sunucudan önce görünür?">

Sonraki sayfa ne zaman yüklenir? `pagination`

<img src="gallery/tr/pagination.svg" width="560" alt="Sonraki sayfa ne zaman yüklenir?">

Üç istek aynı anda süresi dolmuş token’a rastlarsa? `token-refresh`

<img src="gallery/tr/token-refresh.svg" width="560" alt="Üç istek aynı anda süresi dolmuş token’a rastlarsa?">

</details>

<details>
<summary>İş ve performans</summary>

Yeni iş eskisinin yerini alır `effect-queue --variant cancel`

<img src="gallery/tr/effect-queue-cancel.svg" width="560" alt="Yeni iş eskisinin yerini alır">

Yeni iş sırasını bekler `effect-queue --variant queue`

<img src="gallery/tr/effect-queue-queue.svg" width="560" alt="Yeni iş sırasını bekler">

Arayüzü ne kilitliyor? `main-thread`

<img src="gallery/tr/main-thread.svg" width="560" alt="Arayüzü ne kilitliyor?">

Kullanıcı çıkınca iş biter mi? `background-work`

<img src="gallery/tr/background-work.svg" width="560" alt="Kullanıcı çıkınca iş biter mi?">

Kaydırma neden takılır? `frame-budget`

<img src="gallery/tr/frame-budget.svg" width="560" alt="Kaydırma neden takılır?">

</details>

Yeni bir tane çizmek istersen [bu örnekten](skills/isobeat/references/new-type.md) başla (İngilizce).

## TODO

- [x] Türkçe ve İngilizce metinleriyle 20 tür
- [x] Açık tema, koyu tema ve azaltılmış hareket
- [x] Sığmayan yazılar için otomatik kontrol
- [ ] `Android` ve `Compose` türleri için hazır iOS metinleri
- [ ] Bütün animasyonları Safari ve Firefox’ta izlemek
- [ ] Uzun bir etiket bir şeklin üstüne gelince uyarmak
- [ ] Kontrolleri her pull request’te çalıştırmak
- [ ] Yeni türler: uygulama açılışı, dependency injection, gerçek zamanlı güncelleme
- [ ] Daha fazla dil

Eksik bir şey mi var? [Issue aç](https://github.com/ardakazanci/isobeat/issues).

## Sponsor

[GitHub Sponsors](https://github.com/sponsors/ardakazanci) ya da [Buy Me a Coffee](https://buymeacoffee.com/ardakazanci). Teşekkürler.

MIT lisanslı.
