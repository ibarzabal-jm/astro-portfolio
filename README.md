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
| `pnpm test` | Pruebas de idioma y tema |
| `pnpm test:build` | Verifica las rutas y enlaces de una compilación existente |
| `pnpm format` | Formateo de archivos |

Las experiencias se editan en `src/data/experiences.ts` y los proyectos en `src/components/Projects/Projects.astro`. El formulario utiliza Web3Forms y requiere conexión a Internet para enviar mensajes.

Las traducciones de la interfaz y los proyectos están en `src/i18n/index.ts` y las de experiencias en `src/i18n/experiences.ts`. Español usa las rutas originales y los otros idiomas usan los prefijos `/en` y `/pt-br`. El tema sigue al sistema por defecto y el botón alterna entre claro y oscuro, guardando la elección.

La sección de inicio tiene las rutas `/home`, `/en/home` y `/pt-br/home`. Las raíces `/`, `/en` y `/pt-br` siguen disponibles como entradas al portfolio.
