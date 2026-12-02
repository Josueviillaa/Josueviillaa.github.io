# AGENTS.md — Contexto del proyecto

> Léelo entero antes de tocar nada. Este fichero es la fuente de contexto del proyecto.

## Qué es

Portfolio y CV web de **Josué**, pentester junior con Máster en Ciberseguridad e IA.
Bilingüe ES/EN. Objetivo: empleabilidad (pentest / red team / purple team).

- Producción: https://josueviillaa.github.io/
- Repo: https://github.com/Josueviillaa/Josueviillaa.github.io
- Local: `C:\Users\josue\Desktop\Portfolio Web`

## Stack

- **Astro 7** + TypeScript (estático)
- **Tailwind CSS v4** (tokens en `src/styles/global.css`, bloque `@theme inline`)
- **MDX** para contenido
- **GitHub Pages** + GitHub Actions
- Node 24 · `npm` (en PowerShell usar `npm.cmd`)

## Arranque

```powershell
npm.cmd install
npm.cmd run dev       # http://localhost:4321
npm.cmd run build     # astro check && astro build
npm.cmd run preview
```

Build de referencia: **53 páginas, 0 errores**.

## Mapa

```
src/
├── components/            # UI (home/*, writeup/*, lab/*, Hero, Hire, Nav…)
├── config/site.ts         # datos personales, enlaces, stats HTB
├── content.config.ts      # schemas de contenido
├── content/
│   ├── writeups/*.mdx     # ES
│   ├── writeups/en/*.mdx  # EN
│   ├── notes/*.mdx        # ES
│   ├── notes/en/*.mdx     # EN
│   ├── reports/*.mdx      # informes de pentest (ES)
│   ├── reports/en/*.mdx   # informes (EN)
│   └── tools/*.mdx        # herramientas
├── data/                  # skills, certs, attack, glossary
├── i18n.ts                # diccionario UI ES/EN
├── layouts/               # BaseLayout, WriteupLayout, NoteLayout, ToolLayout
├── lib/                   # content-lang, writeups, notes, tools, stats, url
├── pages/                 # ES en raíz, EN bajo /en/
└── styles/global.css      # tokens y estilos base
```

## Añadir contenido

### Writeup
1. Copia `src/content/writeups/_plantilla.mdx` a `<slug>.mdx`.
2. Rellena frontmatter (`title`, `platform`, `os`, `difficulty`, `date`, `tags`, `summary`, `ports`).
3. Traduce en `src/content/writeups/en/<slug>.mdx` (mismo slug).
4. `draft: true` si la máquina sigue activa en HTB.
5. `npm.cmd run build`.

### Nota
Igual, en `src/content/notes/` y `src/content/notes/en/`.

### Componentes MDX globales
`<Terminal>`, `<Lesson>`, `<Callout type="tip|info|note|warning">`,
`<AttackChain steps={[{title, desc, action, tone}]} />` (`tone`: start|step|pending|win).

## i18n

- ES en `/`, EN en `/en/`.
- **Mismo slug en ambos idiomas** (`/en/notas/`, `/en/herramientas/`).
- `getLang`, `useT`, `switchHref` en `src/i18n.ts`.
- Todo texto nuevo va en los **dos** bloques.

## Diseño

- Tema **solo oscuro**. Referencia: `mindsecurity.org`.
- Paleta en `src/styles/global.css`:
  `--bg #050a08`, `--surface #08130e`, `--surface-raised #0e2118`,
  `--line #17382a`, `--text #bfe9d2`, `--text-muted #8dbba3`, `--accent #35f29a`.
- Tipografía: **Red Hat Mono** autohospedada en `/public/fonts` (sin Google Fonts).
- Nav tipo `./seccion`; cabeceras de sección con prefijo `#`.
- Acento rotatorio vía `data-accent` (6 paletas).
- La landing `/contratame/` (`Hire.astro`) mantiene su propio tema verde.

## Despliegue

Push a `main` → `.github/workflows/deploy.yml` → Pages.

```powershell
git add -A
git commit -m "tipo: descripción en español"
git push
gh run watch --exit-status
curl.exe -s -o NUL -w "%{http_code}" https://josueviillaa.github.io/
```

## Reglas

- **HTB ToS**: no publicar soluciones de máquinas/Sherlocks **activas**. Para contenido activo,
  artículo divulgativo o nota sin spoilers.
- **Redactar** credenciales, hashes, flags e IPs reales.
- **No inventar** datos, métricas ni certificaciones.
- **Nada de datos privados en el repo**: el contexto del agente y documentos personales
  viven fuera, en `C:\Users\josue\Documents\Portfolio-Context` (no versionado).
- No enviar candidaturas, iniciar sesión ni resolver CAPTCHAs en su nombre.
- Commits en español, autor `Josu <josueeloo@icloud.com>`.
- Verificar build antes de dar algo por hecho.

## Estado (2026-12-01)

- 57 páginas, build limpio, deploy en verde.
- eJPT obtenida; 75 máquinas HTB (Professional); 13 writeups publicados.
- Rediseño: paleta y tipografía de mindsecurity, marca `josue@lab`.
- Sección `/informes/` con colección propia, tabla de hallazgos y muestra RedEye.
- Fuentes autohospedadas, sin peticiones externas ni `topo.svg`.
- Repo limpio: sin `.context/`, sin `.claude/`, sin carta de presentación.

## Pendientes

- [ ] Añadir los writeups nuevos (pendiente de recibir los `.mdx`).
- [ ] CV en PDF en inglés.
- [ ] Revisar el nav a 1024–1279 px en un monitor real.
