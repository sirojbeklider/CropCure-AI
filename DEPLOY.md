# Netlify'ga Deploy Qilish

## Bir marta bosish bilan deploy qilish

### Usul 1: GitHub orqali (Tavsiya etiladi)

1. **GitHub'ga yuklash:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Netlify'ga kirish:**
   - [netlify.com](https://www.netlify.com) ga kirib, "Add new site" → "Import an existing project" ni tanlang
   - GitHub'ni ulang va repository'ni tanlang
   - Netlify avtomatik ravishda `netlify.toml` faylini topadi va sozlamalarni yuklaydi
   - "Deploy site" tugmasini bosing

3. **Tayyor!** Ilova bir necha daqiqada deploy bo'ladi.

### Usul 2: Netlify CLI orqali

```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod
```

## Ikonkalarni qo'shish

PWA uchun ikonkalar kerak. Quyidagi o'lchamlarda PNG rasmlar yarating:
- `public/icon-192.png` (192x192 piksel)
- `public/icon-512.png` (512x512 piksel)

Ikonka dizayni: Yashil rangda o'simlik yoki barg simvoli bo'lsin.

## Muhim eslatmalar

- Netlify avtomatik ravishda Next.js plugin'ini o'rnatadi
- Build vaqtida `npm run build` avtomatik ishga tushadi
- Ilova mobil brauzerda PWA sifatida ishlaydi (Add to Home Screen)

