# AGENTS.md — Contexto del proyecto

> Este fichero existe para que cualquier persona o asistente pueda continuar el proyecto
> sin depender de un chat anterior. Si eres un agente: **léelo entero antes de tocar nada**.

## Qué es

Portfolio y CV web de **Josué** (handle: `sh4rk`), pentester junior con Máster en
Ciberseguridad e IA. Bilingüe ES/EN. Objetivo: empleabilidad (pentest / red team / purple team).

- Producción: https://josueviillaa.github.io/
- Repo: https://github.com/Josueviillaa/Josueviillaa.github.io
- Local: `C:\Users\josue\Desktop\Portfolio Web`

## Stack

- **Astro 7** + TypeScript (sitio estático)
- **Tailwind CSS v4** (tokens vía `@theme` en `src/styles/global.css`)
- **MDX** para contenido (`@astrojs/mdx`, `@astrojs/markdown-remark`)
- **GitHub Pages** + GitHub Actions (`deploy.yml`)
- Node 24 · `npm`

## Arranque rápido

```powershell
# En Windows/PowerShell los scripts npm pueden estar bloqueados:
#   usa npm.cmd en lugar de npm
npm.cmd install
npm.cmd run dev       # http://localhost:4321
npm.cmd run build     # astro check && astro build  -> dist/
npm.cmd run preview
```

Build de referencia: **53 páginas, 0 errores**.

## Mapa del proyecto

```
src/
├── components/            # UI (home/*, writeup/*, lab/*, Hire, Nav, ...)
├── config/site.ts         # datos personales, enlaces, stats HTB
├── content.config.ts      # schemas de las content collections
├── content/
│   ├── writeups/*.mdx     # ES
│   ├── writeups/en/*.mdx  # EN
│   ├── notes/*.mdx        # ES
│   ├── notes/en/*.mdx     # EN
│   ├── tools/*.mdx        # herramientas (ES/EN)
│   └── writeups/_plantilla.mdx
├── data/                  # skills, certs, attack (ATT&CK), glossary
├── i18n.ts                # diccionario UI ES/EN
├── layouts/               # BaseLayout, WriteupLayout, NoteLayout, ToolLayout
├── lib/                   # content-lang, writeups, notes, tools, stats, reading, url, rehype-glossary
├── pages/                 # ES en raíz, EN bajo /en/
└── styles/global.css      # tokens de diseño
```

## Cómo añadir contenido

### Un writeup

1. Copia `src/content/writeups/_plantilla.mdx` a `src/content/writeups/<slug>.mdx`.
2. Rellena el frontmatter (título, plataforma, OS, dificultad, fecha, tags, summary, ports).
3. Traduce a `src/content/writeups/en/<slug>.mdx` (mismo slug).
4. `draft: true` si el contenido de HTB sigue activo.
5. `npm.cmd run build` y verifica en `dist/`.

### Una nota

Igual, en `src/content/notes/<slug>.mdx` + `src/content/notes/en/<slug>.mdx`.

### Componentes MDX globales

Disponibles sin importar: `<Terminal>`, `<Lesson>`, `<Callout type="tip|info|note|warning">`,
`<AttackChain steps={[{title, desc, action, tone}]} />` (`tone`: start|step|pending|win).

## i18n

- ES en `/`, EN en `/en/`.
- **Se usa el mismo slug en ambos idiomas** (p. ej. `/en/notas/`, `/en/herramientas/`).
- `getLang(url)`, `useT(lang)`, `switchHref(url, target)` en `src/i18n.ts`.
- Textos nuevos: añadir en los **dos** bloques del diccionario.

## Sistema de diseño

- Tema **solo oscuro**, estética terminal/cyberpunk.
- Tokens en `src/styles/global.css` dentro de `@theme inline`:
  `--bg`, `--surface`, `--surface-raised`, `--line`, `--accent`, `--accent-ink`, `--warn`, `--crit`.
- Acento rotatorio: `data-accent` en `<html>`, 6 colores.
- Fuentes: **JetBrains Mono** (display) + **Space Grotesk**; el CV imprimible usa sans.
- Radios muy afilados; títulos mono con `letter-spacing` negativo.
- La landing `/contratame/` (`src/components/Hire.astro`) tiene **tema propio**
  (fondo `#050a08`, Red Hat Mono, verde `#35f29a`) inspirado en mindsecurity.org.

## Despliegue

Push a `main` → `.github/workflows/deploy.yml` → GitHub Pages.

```powershell
git add -A
git commit -m "tipo: descripción en español"
git push
gh run watch --exit-status
curl.exe -s -o NUL -w "%{http_code}" https://josueviillaa.github.io/
```

## Reglas y restricciones

- **HTB ToS**: nunca publicar soluciones de máquinas/Sherlocks **activas**. Para contenido activo:
  artículo divulgativo genérico o nota sin spoilers.
- **Redactar** credenciales, hashes, flags e IPs reales en todo lo publicado.
- **No inventar** datos personales, métricas ni certificaciones. Todo debe ser real y verificable.
- No enviar candidaturas, rellenar formularios, iniciar sesión ni resolver CAPTCHAs en su nombre.
- Commits en español, autor `Josu <josueeloo@icloud.com>`.
- Verificar build **antes** de decir que algo está hecho.

## Estado actual (2026-12-01)

- 53 páginas, build limpio, deploy en verde (último run: éxito, 2026-11-29).
- eJPT obtenida; 75 máquinas HTB (rank Professional); 13 writeups publicados.
- Landing de contratación ES/EN operativa (200).
- Notas: `rodc-tier-zero`, `dutybound`, `php2shell`.
- Herramienta publicada: `mssql-smk-decrypt`.

## Pendientes

- [ ] CV en PDF **en inglés** (falta volcar experiencia real).
- [ ] Ampliar búsqueda de ofertas (InfoJobs + remoto internacional).
- [ ] `CARTA-PRESENTACION.md` está sin commitear en la raíz (decidir si se publica o se mueve).
- [ ] Dominio propio si se quiere un subdominio real para la landing.
- [ ] Añadir sección de **informes de pentest** (ver auditoría en el vault de Obsidian).

## Historial recuperado

Las transcripciones del asistente anterior están en `.context/` (ignorado por git):

- `peticiones-y-decisiones.md` — las 113 peticiones del usuario, en orden.
- `resumenes-de-contexto.md` — resúmenes técnicos de cada fase del proyecto.

## Cómo continuar sin el chat original

1. Lee este fichero.
2. `npm.cmd run dev` y abre `http://localhost:4321`.
3. Revisa `git log --oneline -10` para ver el estado.
4. Si necesitas una decisión antigua, búscala en `.context/`.
