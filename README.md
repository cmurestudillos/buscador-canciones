<p align="center">
    <a href="https://www.buymeacoffee.com/cmur" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" style="height: 60px !important;width: 217px !important;" ></a>
</p>

# Buscador de Canciones y Letras

SPA en **React 18 + TypeScript** para buscar letras de canciones e información de artistas usando las APIs `lyrics.ovh` y `TheAudioDB`.

**Deploy:** https://buscador-canciones.vercel.app

## Requisitos

- Node.js 20+
- pnpm 11+

## Instalación

```bash
pnpm install
```

## Desarrollo

```bash
pnpm dev
```

Abre `http://localhost:3000/`.

## Scripts

| Script | Descripción |
|--------|-------------|
| `pnpm dev` | Servidor de desarrollo (Vite, puerto 3000) |
| `pnpm build` | Build de producción en `/dist` |
| `pnpm preview` | Previsualizar build local |
| `pnpm test` | Ejecutar tests (28 tests con Vitest) |
| `pnpm test:watch` | Tests en modo watch |
| `pnpm type-check` | Verificación TypeScript |
| `pnpm lint` | ESLint — 0 errores |
| `pnpm lint:fix` | Corregir errores automáticamente |
| `pnpm format` | Formatear con Prettier |

## Stack

- **React 18** + **TypeScript** (strict) + Vite 6
- **Bootstrap 5** + Font Awesome 7 (local)
- **Axios 1.x** con respuestas tipadas
- **Vitest** + Testing Library — 28 tests
- **ESLint 9** flat config + typescript-eslint + Prettier 3

## APIs

- `https://api.lyrics.ovh/v1/{artista}/{cancion}` — Letras
- `https://www.theaudiodb.com/api/v1/json/2/search.php?s={artista}` — Info del artista

## Más información

[Documentación React](https://react.dev/) · [Vitest docs](https://vitest.dev/)
