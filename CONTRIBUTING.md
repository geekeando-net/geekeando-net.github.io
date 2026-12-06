# Contribuir a Geekeando

## Entorno

- Node.js 24
- pnpm 12.26.0
- Instala dependencias con `pnpm install --frozen-lockfile`.
- Ejecuta la validación completa con `pnpm run build`.

No uses npm ni generes un `package-lock.json`; `pnpm-lock.yaml` es el lockfile oficial.

## Rama `blog-content`

Esta rama está reservada para contenido editorial. Solo permite cambios dentro de:

- `src/pages/posts/`
- `src/assets/images/posts/`

Los cambios técnicos, de diseño y de configuración deben desarrollarse en una rama separada y abrirse como pull request hacia `develop`.
