import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Writeups de máquinas. Cada archivo .md/.mdx en src/content/writeups/
 * es una máquina; el nombre del archivo es el slug de la URL.
 * Los archivos que empiezan por "_" se ignoran (útil para plantillas).
 */
const writeups = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/writeups' }),
  schema: z.object({
    title: z.string(),
    platform: z.string().default('HackTheBox'),
    /** SO; texto libre, p. ej. "Linux" o "Linux (Ubuntu)" */
    os: z.string().default('Linux'),
    /** easy/medium/hard/insane en cualquier mayúscula/minúscula; se normaliza */
    difficulty: z
      .preprocess(
        (v) => (typeof v === 'string' && v.length ? v[0].toUpperCase() + v.slice(1).toLowerCase() : v),
        z.enum(['Easy', 'Medium', 'Hard', 'Insane']),
      ),
    /** Fecha de publicación del writeup */
    date: z.coerce.date(),
    /** Puertos: números o textos; "22" y 22 valen igual */
    ports: z.array(z.coerce.string()).default([]),
    tags: z.array(z.string()).default([]),
    /** Una o dos frases; se muestra en la tarjeta de la home */
    summary: z.string(),
    retired: z.boolean().default(true),
    /** true = no se publica en el build de producción */
    draft: z.boolean().default(false),
  }),
});

/**
 * Notas / técnicas. Artículos sobre un concepto o vector (no una máquina
 * concreta). Un archivo .md/.mdx por nota en src/content/notes/.
 */
const notes = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    /** Área de la nota, p. ej. "Active Directory" */
    topic: z.string().default('Active Directory'),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    summary: z.string(),
    draft: z.boolean().default(false),
  }),
});

/**
 * Herramientas. Utilidades y scripts propios (ofensiva / forense). Un
 * archivo .md/.mdx por herramienta en src/content/tools/. El script real
 * vive en /public/tools/ para poder descargarse y verse en GitHub.
 */
const tools = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/tools' }),
  schema: z.object({
    title: z.string(),
    /** Una frase: qué hace la herramienta. */
    summary: z.string(),
    date: z.coerce.date(),
    /** Lenguaje principal, p. ej. "PowerShell" o "Python". */
    language: z.string().default('PowerShell'),
    /** Ruta del fichero descargable bajo /public (ej. "/tools/x.ps1"). */
    download: z.string(),
    /** URL completa al fichero en GitHub. */
    repo: z.string().url().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

/**
 * Informes de pentest. Un archivo .md/.mdx por informe en src/content/reports/.
 * Los hallazgos van estructurados en el frontmatter para poder renderizarlos
 * como tabla, contar severidades y filtrar sin tocar el cuerpo del informe.
 */
const reports = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/reports' }),
  schema: z.object({
    title: z.string(),
    client: z.string().default('Confidencial'),
    date: z.coerce.date(),
    summary: z.string(),
    scope: z.array(z.string()).default([]),
    findings: z
      .array(
        z.object({
          id: z.string(),
          title: z.string(),
          severity: z.enum(['critical', 'high', 'medium', 'low', 'info']),
          cvss: z.number().min(0).max(10).optional(),
          status: z.enum(['open', 'resolved', 'accepted']).default('resolved'),
          impact: z.string(),
          remediation: z.string(),
        }),
      )
      .default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { writeups, notes, tools, reports };
