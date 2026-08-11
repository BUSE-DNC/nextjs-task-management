# 🚀 Next.js Task & User Management Application

Bu proje, **Next.js** ve **Redux Toolkit Query (RTK Query)** kullanılarak geliştirilmiş, rol bazlı yetkilendirme, gelişmiş form doğrulamaları ve dinamik görev/kullanıcı yönetimini barındıran modern bir web uygulamasıdır.

---

## 🛠️ Kullanılan Teknolojiler

* **Framework:** Next.js (App Router), React
* **State Management & Data Fetching:** Redux Toolkit, RTK Query
* **Form & Validation:** Formik, Yup
* **UI & Styling:** Material-UI (MUI), SCSS
* **Type Safety:** TypeScript
* **Mock Backend:** JSON Server

---

## ✨ Öne Çıkan Özellikler

* **Görev Yönetimi (Todos):** Satır içi düzenleme (Inline Edit), klavye kısayolları (Enter/ESC) ve asenkron mutasyon yönetimi (`.unwrap()`).
* **Kullanıcı Yönetimi (Users):** Rol bazlı görünürlük, kullanıcı ekleme modalları ve dinamik yetki anahtarları.
* **Form Doğrulama (Validation):** Formik ve Yup entegrasyonu ile anlık hata mesajları ve güvenli onay (Dialog) mekanizmaları.
* **Performans & Optimizasyon:** Arama alanlarında Debounce yapısı, RTK Query etiket yönetimi (`invalidatesTags`) ve build optimizasyonları.

---

## 🚀 Kurulum ve Çalıştırma

1. **Bağımlılıkları Yükleyin:**
   ```bash
   npm install
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
