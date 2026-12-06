# Contribuir a Geekeando

## Entorno

- Node.js 24
- pnpm 10.28.1
- Instala dependencias con `pnpm install --frozen-lockfile`.
- Copia `.env.example` a `.env` solo si vas a probar el formulario localmente.
- Ejecuta la validación completa con `pnpm run build`.

Usa exclusivamente pnpm; `pnpm-lock.yaml` es el lockfile oficial.

## Rama `blog-content`

Esta rama está reservada para contenido editorial. Solo permite cambios dentro de:

- `src/pages/posts/`
- `src/assets/images/posts/`

Los cambios técnicos, de diseño y de configuración deben desarrollarse en una rama separada y abrirse como pull request hacia `develop`.

No subas `.env`, claves, artefactos de `dist/`, contenido de prueba ni cambios de lockfile hechos con otro gestor.
