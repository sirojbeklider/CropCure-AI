# CropCure AI

O'simliklar salomatligini AI orqali diagnostika qilish uchun Web-ilova.

## Texnik xususiyatlar

- **Frontend**: Next.js 14 (React) + Tailwind CSS
- **AI**: TensorFlow.js integratsiyasi (tayyor)
- **Mobil**: To'liq responsive dizayn va PWA qo'llab-quvvatlash
- **Deploy**: Netlify uchun tayyor

## O'rnatish

```bash
npm install
```

## Ishlatish

Development rejimida ishga tushirish:

```bash
npm run dev
```

Production build:

```bash
npm run build
npm start
```

## Netlify'ga deploy qilish

1. GitHub'ga kodni yuklang
2. Netlify'ga kirib, yangi site yarating
3. GitHub repository'ni tanlang
4. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
5. Deploy tugmasini bosing

Yoki `netlify.toml` fayli allaqachon sozlangan, shuning uchun avtomatik ishlaydi.

## AI Model integratsiyasi

Hozirgi vaqtda mock AI service ishlatilmoqda. Haqiqiy modelni qo'shish uchun:

1. TensorFlow.js modelini yuklang
2. `lib/aiService.ts` faylida `analyzePlant` funksiyasini yangilang
3. PlantVillage modelini yoki o'z modelingizni qo'llang

### PWA Ikonkalari

Mobil ilova sifatida ishlashi uchun ikonkalar qo'shing:
- `public/icon-192.png` (192x192 piksel)
- `public/icon-512.png` (512x512 piksel)

Ikonkalarni qo'shgandan so'ng `public/manifest.json` faylini yangilang.

## Kontakt

**Bekchonova Farangiz**  
Telefon: +998 (99) 642-83-10

## Litsenziya

MIT

