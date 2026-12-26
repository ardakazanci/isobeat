# isobeat: mobil geliştiriciler için animasyonlu diyagramlar

[English](README.md)

Android ve iOS uygulamalarının nasıl çalıştığını anlatan animasyonlu SVG diyagramlar: state, yaşam döngüsü, gezinme, önbellek, coroutine ve daha fazlası. Claude Code skill’i olarak ya da tek bir komutla kullan.

<p align="center"><img src="gallery/tr/cache-first.svg" width="640" alt="Ekran veritabanından okur, ağ yalnızca veritabanını günceller"></p>

- **20 tür.** Her biri mobil geliştiricilerin sık sorduğu bir soruyu yanıtlar
- **Tek SVG dosyası.** JavaScript yok, bağımlılık yok. README’de, blogda, dokümanda çalışır
- **Hareket ederken anlatır.** Her adımın kendi cümlesi vardır
- **Okuyana uyar:** açık ve koyu tema, hareketi azaltanlar için sabit görüntü
- **Türkçe ve İngilizce** hazır gelir, diğer diller için kendi metnini verirsin

## Claude Code ile kullan

```bash
git clone https://github.com/ardakazanci/isobeat.git
mkdir -p ~/.claude/skills && cp -R isobeat/skills/isobeat ~/.claude/skills/
```

Sonra kendi cümlelerinle iste:

> Bu yazıya, ekran dönünce ViewModel’in neden yaşadığını gösteren bir diyagram ekle.

## Claude olmadan kullan

Node 20 veya daha yenisi yeterli.

```bash
cd isobeat/skills/isobeat
node scripts/render.mjs --list
node scripts/render.mjs cache-first --lang tr --out cache-first.svg
```

Metinleri kendi kodundaki adlarla değiştir:

```bash
node scripts/render.mjs cache-first --lang tr --words > words.json
node scripts/render.mjs cache-first --lang tr --text words.json --out cache-first.svg
```

## Diyagram nasıl okunur

Kutu bir sahiptir, üstünde duranlar da onun tuttuklarıdır. Renk her zaman durumu gösterir:

| Açık mavi | Mavi | Yeşil | Gri | Kırmızı |
| --- | --- | --- | --- | --- |
| bekliyor | çalışıyor | bitti | bırakıldı | başarısız |

Köşedeki küçük `Android` ya da `Compose` yazısı, davranışın o platforma ait olduğunu söyler. Diğerlerinin iOS’taki adları [skill dosyasında](skills/isobeat/SKILL.md).

## Galeri

### State ve arayüz

<table>
<tr>
<td width="50%" valign="top"><img src="gallery/tr/state-flow.svg" alt="Bir basış nasıl yeni ekrana dönüşür?"><br><code>state-flow</code> Bir basış nasıl yeni ekrana dönüşür?</td>
<td width="50%" valign="top"><img src="gallery/tr/recomposition.svg" alt="Arayüzün hangi parçaları yeniden çalışır?"><br><code>recomposition</code> Arayüzün hangi parçaları yeniden çalışır?</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="gallery/tr/state-scope.svg" alt="Hangi state ne kadar yaşar?"><br><code>state-scope</code> Hangi state ne kadar yaşar?</td>
</tr>
</table>

### Yaşam döngüsü

<table>
<tr>
<td width="50%" valign="top"><img src="gallery/tr/config-change.svg" alt="Ekran yeniden kurulunca ne yaşar?"><br><code>config-change</code> Ekran yeniden kurulunca ne yaşar?</td>
<td width="50%" valign="top"><img src="gallery/tr/process-death.svg" alt="Sistem uygulamayı sonlandırınca ne geri gelir?"><br><code>process-death</code> Sistem uygulamayı sonlandırınca ne geri gelir?</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="gallery/tr/cancellation.svg" alt="Ekran kapanınca ne durur?"><br><code>cancellation</code> Ekran kapanınca ne durur?</td>
<td width="50%" valign="top"><img src="gallery/tr/memory-leak.svg" alt="Kapanan ekran neden hâlâ bellekte?"><br><code>memory-leak</code> Kapanan ekran neden hâlâ bellekte?</td>
</tr>
</table>

### Gezinme ve sistem

<table>
<tr>
<td width="50%" valign="top"><img src="gallery/tr/back-stack.svg" alt="Geri nereye götürür?"><br><code>back-stack</code> Geri nereye götürür?</td>
<td width="50%" valign="top"><img src="gallery/tr/deep-link.svg" alt="Bağlantıyla açılan ekranın altında ne var?"><br><code>deep-link</code> Bağlantıyla açılan ekranın altında ne var?</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="gallery/tr/push.svg" alt="Bildirim telefona nasıl ulaşır?"><br><code>push</code> Bildirim telefona nasıl ulaşır?</td>
<td width="50%" valign="top"><img src="gallery/tr/permission.svg" alt="İzin ne zaman istenmeli?"><br><code>permission</code> İzin ne zaman istenmeli?</td>
</tr>
</table>

### Veri

<table>
<tr>
<td width="50%" valign="top"><img src="gallery/tr/cache-first.svg" alt="Veri nereden okunur?"><br><code>cache-first</code> Veri nereden okunur?</td>
<td width="50%" valign="top"><img src="gallery/tr/offline-sync.svg" alt="Çevrimdışı yapılan değişikliklere ne olur?"><br><code>offline-sync</code> Çevrimdışı yapılan değişikliklere ne olur?</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="gallery/tr/optimistic-update.svg" alt="Beğeni neden sunucudan önce görünür?"><br><code>optimistic-update</code> Beğeni neden sunucudan önce görünür?</td>
<td width="50%" valign="top"><img src="gallery/tr/pagination.svg" alt="Sonraki sayfa ne zaman yüklenir?"><br><code>pagination</code> Sonraki sayfa ne zaman yüklenir?</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="gallery/tr/token-refresh.svg" alt="Üç istek aynı anda süresi dolmuş token’a rastlarsa?"><br><code>token-refresh</code> Üç istek aynı anda süresi dolmuş token’a rastlarsa?</td>
</tr>
</table>

### İş ve performans

<table>
<tr>
<td width="50%" valign="top"><img src="gallery/tr/effect-queue-cancel.svg" alt="Yeni iş eskisinin yerini alır"><br><code>effect-queue --variant cancel</code> Yeni iş eskisinin yerini alır</td>
<td width="50%" valign="top"><img src="gallery/tr/effect-queue-queue.svg" alt="Yeni iş sırasını bekler"><br><code>effect-queue --variant queue</code> Yeni iş sırasını bekler</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="gallery/tr/main-thread.svg" alt="Arayüzü ne kilitliyor?"><br><code>main-thread</code> Arayüzü ne kilitliyor?</td>
<td width="50%" valign="top"><img src="gallery/tr/background-work.svg" alt="Kullanıcı çıkınca iş biter mi?"><br><code>background-work</code> Kullanıcı çıkınca iş biter mi?</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="gallery/tr/frame-budget.svg" alt="Kaydırma neden takılır?"><br><code>frame-budget</code> Kaydırma neden takılır?</td>
</tr>
</table>

## Kendi türünü çiz

Yeni bir tür, kısa bir dosyadan ibarettir. [Rehberde](skills/isobeat/references/new-type.md) eksiksiz bir örnek var (İngilizce). Pull request açmadan önce `npm run gallery` ve `npm run check` komutlarını çalıştır.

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

isobeat sana zaman kazandırıyorsa [GitHub Sponsors](https://github.com/sponsors/ardakazanci) ya da [Buy Me a Coffee](https://buymeacoffee.com/ardakazanci) üzerinden destek olabilirsin.

## Lisans

[MIT](LICENSE)
