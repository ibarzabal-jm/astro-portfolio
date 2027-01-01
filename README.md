# Portfolio de Juanma Ibarzabal

Portfolio estático desarrollado con Astro, TypeScript y CSS. Incluye experiencia profesional, proyectos, descarga del CV y formulario de contacto.

## Requisitos

- Node.js 26.3 o posterior (también se admite Node.js 24.16 o posterior de la rama 24).
- pnpm 11.25.0.

En Windows, con NVM for Windows puedes ejecutar `nvm install 26.15.1` y `nvm use 26.15.1`. Comprueba `node --version` antes de continuar.

## Desarrollo local

Instala pnpm si aún no está disponible.

```powershell
npm install -g pnpm@11.25.0
pnpm install --frozen-lockfile
pnpm dev
```

Abre http://localhost:4321.

## Comandos

| Comando | Uso |
| --- | --- |
| `pnpm dev` | Servidor de desarrollo |
| `pnpm build` | Comprobación de tipos y generación en `dist/` |
| `pnpm preview` | Vista previa de la compilación |
| `pnpm lint` | Análisis de código |
| `pnpm format` | Formateo de archivos |

Las experiencias se editan en `src/data/experiences.ts` y los proyectos en `src/components/Projects/Projects.astro`. El formulario utiliza Web3Forms y requiere conexión a Internet para enviar mensajes.
