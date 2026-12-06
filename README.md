# Geekeando

Sitio web del laboratorio maker de Geekeando. Documenta proyectos de electrónica, impresión 3D, papercraft, audio y otras prácticas de prototipado.

## Stack

- Astro 7 con salida SSR
- Node.js 24 en Vercel
- pnpm 10.28.1
- Tailwind CSS 4
- Adaptador `@astrojs/vercel`
- Resend para correo transaccional
- Cloudflare Turnstile para protección del formulario

El repositorio usa exclusivamente pnpm. `pnpm-lock.yaml` es el único lockfile.

## Desarrollo local

```sh
pnpm install --frozen-lockfile
pnpm run dev
```

El sitio local usa Astro con el servicio de imágenes passthrough. El adaptador Vercel no implementa `astro preview`; para inspeccionar el SSR local usa `pnpm run dev`.

Para validar exactamente antes de publicar:

```sh
pnpm run build
pnpm audit --prod
```

`pnpm run build` ejecuta `astro check` y `astro build`.

## Estructura relevante

```text
src/
├── components/           # UI compartida
├── content/projects/     # Page bundles de proyectos maker
├── layouts/              # Layouts generales y de artículos
├── pages/
│   ├── api/contact.ts    # Endpoint de contacto
│   └── projects/         # Catálogo y detalle de proyectos
└── utils/                # Navegación, tarjetas y textos
```

Los aliases se mantienen en [tsconfig.json](./tsconfig.json). Los más usados son `@`, `@components`, `@layouts`, `@styles`, `@images` y `@authors`.

## Rutas públicas

- `/blog`: biblioteca técnica canónica.
- `/blogs`: redirección permanente a `/blog`.
- `/contact`: contacto general.
- `/uplink`: contacto prioritario para colaboraciones y proyectos.
- `/projects`: catálogo; las categorías sin proyectos no se publican.

## Contacto

El formulario envia `multipart/form-data` al endpoint mismo origen `/api/contact`.

Variables requeridas en Vercel, como secretos de servidor:

```text
RESEND_API_KEY
TURNSTILE_SECRET_KEY
```

No deben exponerse con prefijo público ni guardarse en Git. La clave de sitio de Turnstile no es un secreto y está incorporada en el formulario.

El endpoint valida:

- origen permitido
- tipo de contenido
- campos y longitudes
- correo electrónico
- token Turnstile
- resultados de Resend

También responde a preflight `OPTIONS`. Los orígenes permitidos se definen en `src/pages/api/contact.ts`.

## Despliegue en Vercel

El archivo [vercel.json](./vercel.json) define:

```sh
pnpm install --frozen-lockfile
pnpm run build
```

El runtime de función es Node.js 24 y se configura en [astro.config.mjs](./astro.config.mjs). El flujo de entrega es `rama de trabajo → develop → main`. Los cambios de `develop` generan el deployment de preview de Vercel. Una vez validados, `develop` se integra a `main` mediante pull request; ese merge activa el deployment de producción.

No hagas push directo a `main`.

No se debe cambiar el gestor ni el lockfile directamente. Para añadir dependencias:

```sh
pnpm add paquete
pnpm add -D paquete
```

## Proyectos maker

Cada proyecto vive en su propia carpeta bajo `src/content/projects/<nombre>/`:

```text
src/content/projects/<nombre>/
├── index.md
├── cover.png
├── <step-image>.png
├── downloads/
│   └── recurso.pdf
└── gallery/
    └── foto-01.jpg
```

El archivo `index.md` contiene frontmatter y contenido Markdown. Ejemplo:

```md
---
title: "Nombre del proyecto"
description: "Descripción técnica breve."
category: "arduino"
difficulty: "Intermedio"
pubDate: 2026-01-15
featured: true
image: "./cover.png"
tags: ["IoT", "Automatización"]
author:
  name: "Pedro Carranza"
  avatar: "@authors/default-avatar.png"
  role: "Maker & Developer"
verified: false
materials:
  - { name: "Arduino Uno R3", quantity: 1, link: "#" }
codeRepo: "https://github.com/geekeando-net/..."
downloadFiles:
  - name: "PLANOS"
    file: "./downloads/esquema.pdf"
    type: "PDF"
gallery:
  - "./gallery/foto-01.jpg"
steps:
  - number: 1
    title: "Preparación"
    content: "Descripción del paso."
    code: |
      void setup() {
        // Código
      }
tips:
  - type: "warning"
    message: "Advertencia técnica."
---

Introducción y objetivos del proyecto.
```

Reglas:

- Categorías admitidas actualmente por la interfaz: `arduino`, `papercraft`, `3d-print` y `music`.
- Usa referencias relativas para imágenes y archivos del page bundle.
- El avatar reside en `src/assets/images/authors/`.
- No publiques categorías, métricas, direcciones o enlaces que no sean verificables.
- Elimina cualquier contenido de prueba antes de integrarlo.

## Blog técnico

Los artículos técnicos de Geekeando fueron migrados a De Bits a Bots en `pedrocarranza.com/blog`.

Geekeando conserva redirecciones 301 desde las antiguas rutas `/blog`, `/blogs`, `/tags/*` y `/posts/<slug>`. El contenido nuevo de Geekeando debe enfocarse en proyectos y bitácoras maker bajo `src/content/projects/`.

## Contribución y operación

Consulta [CONTRIBUTING.md](./CONTRIBUTING.md). Antes de abrir un pull request:

1. Ejecuta `pnpm install --frozen-lockfile`.
2. Ejecuta `pnpm run build`.
3. Comprueba que no aparezcan errores.
4. No incluyas secretos, artefactos generados ni contenido de prueba.
5. Mantén separados un cambio técnico de una migración editorial extensa.
