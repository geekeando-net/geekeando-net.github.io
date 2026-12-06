# Contribuir a Geekeando

## Entorno

- Node.js 24
- pnpm 10.28.1
- Instala dependencias con `pnpm install --frozen-lockfile`.
- Copia `.env.example` a `.env` solo si vas a probar el formulario localmente.
- Ejecuta la validación completa con `pnpm run build`.

Usa exclusivamente pnpm; `pnpm-lock.yaml` es el lockfile oficial.

## Flujo editorial

Geekeando publica proyectos y bitácoras maker en `src/content/projects/`. Los artículos técnicos generales pertenecen a De Bits a Bots en `pedrocarranza.com/blog`.

Los cambios deben desarrollarse en una rama separada y abrirse como pull request hacia `develop`.

No subas `.env`, claves, artefactos de `dist/`, contenido de prueba ni cambios de lockfile hechos con otro gestor.
