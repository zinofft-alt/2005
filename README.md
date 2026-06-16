# مراقبة جودة البروفيلات - PWA

تطبيق ويب متكامل لمراقبة جودة بروفيلات الألمنيوم في المصنع.

## ⚠️ خطوة واحدة مطلوبة قبل الرفع

افتح ملف `vite.config.ts` وغيّر السطر:
```
base: isProd ? '/YOUR_REPO_NAME/' : './',
```
إلى اسم مستودعك الحقيقي، مثلاً:
```
base: isProd ? '/alu-qc-profiles/' : './',
```

## طريقة النشر على GitHub Pages

### الخطوة 1: رفع المشروع على GitHub
```bash
git init
git add .
git commit -m "أول رفع للمشروع"
git branch -M main
git remote add origin https://github.com/USERNAME/REPO_NAME.git
git push -u origin main
```

### الخطوة 2: تفعيل GitHub Pages
1. اذهب إلى مستودعك على GitHub
2. اضغط **Settings** (الإعدادات)
3. من القائمة الجانبية اختر **Pages**
4. في **Source** اختر: **GitHub Actions**
5. احفظ

### الخطوة 3: انتظر دقيقتين
سيعمل الـ workflow تلقائياً وينشر التطبيق.
رابط تطبيقك سيكون: `https://USERNAME.github.io/REPO_NAME/`

## تشغيل محلي
```bash
npm install
npm run dev
```
