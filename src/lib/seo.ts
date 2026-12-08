/**
 * Helpers de SEO para contenido generado.
 * Las descripciones de frontmatter suelen ser resúmenes largos: para meta tags
 * hay que recortarlas sin cortar palabras y sin pasar del límite recomendado.
 */
export function metaDescription(text: string, max = 158): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;

  const cut = clean.slice(0, max - 1);
  const sentenceEnd = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('? '), cut.lastIndexOf('! '));
  const wordEnd = cut.lastIndexOf(' ');
  const end = sentenceEnd > max * 0.75 ? sentenceEnd + 1 : wordEnd > max * 0.6 ? wordEnd : max - 1;

  return `${cut.slice(0, end).trim()}…`;
}
