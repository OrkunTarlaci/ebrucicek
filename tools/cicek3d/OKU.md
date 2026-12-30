# 3D çiçekler

Çiçekler burada kodla modellenir, `motor.js` ile görüntülenir ve kareler `assets/cicek3d/` içine yazılır. Site ve panel yalnızca hazır görselleri kullanır.

- `liste.mjs`: paneldeki büyük hazır çiçek listesi. Yeni çiçek ya da renk eklemek için bir satır yazmak yeterlidir.
- `cicekler.js`: ilk modeller (gül, şakayık, lale...), buket kâğıdı ve kurdele. `turler.js`: diğer bütün çiçek türleri.
- `uretilen.json`: hangi görselin hangi tür ve renkle üretildiği. Silinirse her şey baştan üretilir.

Üretim (Chrome ve ekran kartı olan bir bilgisayarda; yarıda kalırsa kaldığı yerden devam eder):

    node tools/cicek3d/uret.mjs
    npm run build

Tek bir modele bakmak için: `node tools/cicek3d/dene.mjs deneme.png 3 300 kala:FFFFFF:F6D04D iris:6A4FB3:F6D04D`

Panelden özel renkle eklenen çiçek, aynı türün en yakın renkli görseliyle gösterilir. Kendi renginde görünmesi için yukarıdaki iki komut çalıştırılır.

Dosya adları alt çizgiyle başlamamalı: GitHub Pages böyle dosyaları yayınlamaz. Buketin yan yeşillikleri bu yüzden `yesillik-*.webp` adındadır (modelleri `_dal1`, `_dal2`, `_cipso`).

Buket kâğıtları, kurdeleler ve cam vazo (`vazo.js`) ayrı üretilir: `node tools/cicek3d/ambalaj.mjs`, ardından `node tools/cicek3d/uret.mjs liste` ve `npm run build`.

`three.js`: Three.js r164 (MIT lisansı).
