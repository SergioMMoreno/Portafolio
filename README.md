# Portfolio — Product Designer

Portfolio profesional construido con **Next.js 14**, **TypeScript** y **Tailwind CSS**.

---

## 🚀 Instalación y ejecución local

### 1. Instalar dependencias
```bash
npm install
```

### 2. Iniciar el servidor de desarrollo
```bash
npm run dev
```

### 3. Abrir en el navegador
```
http://localhost:3000
```

---

## 📁 Estructura del proyecto

```
portfolio/
 ├ app/
 │ ├ page.tsx                        → Home
 │ ├ work/page.tsx                   → Lista de proyectos
 │ ├ about/page.tsx                  → Sobre mí
 │ ├ contact/page.tsx                → Contacto
 │ └ projects/
 │    ├ oficina-virtual/page.tsx     → Case study: Oficina Virtual
 │    └ martilleros/page.tsx         → Case study: Martilleros BA
 ├ components/
 │ ├ Navbar.tsx                      → Navegación fija
 │ ├ Footer.tsx                      → Pie de página
 │ ├ ProjectCard.tsx                 → Card reutilizable de proyecto
 │ └ Section.tsx                     → Wrapper de sección
 ├ styles/
 │ └ globals.css                     → Tailwind + estilos base
 └ tailwind.config.ts                → Paleta de colores y tokens
```

---

## ✏️ Cómo personalizar el contenido

### Cambiar nombre, email y LinkedIn
- `components/Navbar.tsx` → Línea del logo
- `components/Footer.tsx` → Email y LinkedIn
- `app/contact/page.tsx` → Canales de contacto

### Agregar capturas reales de UI
Reemplazá los placeholders visuales en `components/ProjectCard.tsx` con:
```tsx
import Image from "next/image";
<Image src="/images/tu-captura.png" alt="..." fill className="object-cover" />
```
Y colocá las imágenes en `public/images/`.

### Agregar un nuevo proyecto
1. Crear `app/projects/tu-proyecto/page.tsx`
2. Agregar la card en `app/page.tsx` y `app/work/page.tsx`

---

## 🌐 Deploy en Vercel (recomendado)

### Opción A — Desde GitHub (recomendado)
1. Subí este proyecto a GitHub
2. Entrá a [vercel.com](https://vercel.com) y creá una cuenta
3. Click en **"Add New Project"**
4. Importá tu repositorio de GitHub
5. Vercel detecta Next.js automáticamente — click en **"Deploy"**
6. En ~2 minutos tenés tu portfolio en vivo con una URL pública

### Opción B — Desde la CLI de Vercel
```bash
npm install -g vercel
vercel
```

---

## 🛠 Stack técnico

| Tecnología   | Versión | Uso                    |
|--------------|---------|------------------------|
| Next.js      | 14.2    | Framework React        |
| TypeScript   | 5.x     | Tipado estático        |
| Tailwind CSS | 3.4     | Estilos utilitarios    |
| Inter        | —       | Tipografía (Google)    |
