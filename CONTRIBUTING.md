# Contribuir a Geekeando

## Entorno

- Node.js 24
- pnpm 10.28.1
- Instala dependencias con `pnpm install --frozen-lockfile`.
- Copia `.env.example` a `.env` solo si vas a probar el formulario localmente.
- Ejecuta la validación completa con `pnpm run build`.

Usa exclusivamente pnpm; `pnpm-lock.yaml` es el lockfile oficial.

## Flujo de integración y despliegue

1. Desarrolla en una rama de trabajo.
2. Abre el pull request hacia `develop`.
3. `develop` debe pasar CI y generar el deployment de preview de Vercel.
4. Verifica las rutas afectadas en el preview.
5. Abre un pull request de `develop` hacia `main`.
6. Nunca hagas push directo a `main`.
7. Al fusionar el PR a `main`, Vercel despliega producción.

## Flujo editorial

Geekeando publica proyectos y bitácoras maker en `src/content/projects/`. Los artículos técnicos generales pertenecen a De Bits a Bots en `pedrocarranza.com/blog`.

Los cambios deben seguir el flujo `rama → develop → main` descrito arriba.

No subas `.env`, claves, artefactos de `dist/`, contenido de prueba ni cambios de lockfile hechos con otro gestor.
