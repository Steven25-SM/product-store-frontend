# Product Store — Frontend

Frontend desarrollado con Next.js 16, React y TypeScript.

## Requisitos
- Node.js 20.9 o superior.
- Backend de Product Store ejecutándose.

## Instalación
```bash
npm install
cp .env.local.example .env.local
npm run dev
```

Configura `NEXT_PUBLIC_API_URL` con la URL del backend y `JWT_SECRET` con el mismo secreto configurado en el backend. En Windows puedes copiar `.env.local.example` y renombrarlo a `.env.local`.

## Comandos
```bash
npm run dev
npm run lint
npm run build
```

## Imágenes de catálogo
Las fotos de producto se asignan por modelo en `lib/product-image.ts`. Las URLs son fotografías de producto encontradas en páginas de producto de Lenovo, Vatan Bilgisayar, Fado/Amazon, Viva Digital, LDLC y Redragon. Si una fuente cambia o impide hotlinking, reemplaza su URL por una imagen propia alojada en `public/products`.
