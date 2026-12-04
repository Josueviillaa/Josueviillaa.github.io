/**
 * ============================================================
 *  TUS DATOS — edita este archivo para personalizar la web.
 *  Lo que siga con  TODO(Josu)  es un placeholder por rellenar.
 *
 *  El sitio es bilingüe: cada texto tiene versión `es` y `en`
 *  dentro de `content`. Lo que no depende del idioma (nombre,
 *  email, enlaces) vive en `site`.
 * ============================================================
 */
import type { Lang } from '../i18n';

export const site = {
  name: 'Josué',
  /** Alias/handle profesional (sin leet). Se muestra en nav y terminal. */
  handle: 'josue',
  email: 'josueeloo@icloud.com',
  links: {
    github: 'Josueviillaa',
    linkedin: 'josuevillaa',
  },
  // Perfil de HackTheBox. Actualiza rank/machines cuando cambien
  // (HTB no da API pública, así que se mantienen a mano).
  htb: {
    url: 'https://app.hackthebox.com/users/2811454',
    rank: 'Professional',
    machines: 75,
  },
} as const;

interface Fact {
  label: string;
  value: string;
}

interface LocaleContent {
  role: string;
  /** Titular principal del hero (propuesta de valor, no el nombre). */
  headline: string;
  /** Frase del hero. */
  pitch: string;
  /** Texto junto al dot del hero (estado, sobrio). */
  status: string;
  description: string;
  /** SOBRE MÍ — 2-3 párrafos. Cada string es un párrafo. */
  about: string[];
  /** Datos rápidos de la ficha lateral. */
  facts: Fact[];
  /** Valores del panel "terminal" del hero. */
  profile: { role: string; education: string };
}

export const content: Record<Lang, LocaleContent> = {
  es: {
    role: 'Pentester · Aplicaciones web y Active Directory',
    headline: 'Pentesting web y Active Directory, con cada paso documentado.',
    pitch:
      'Pentester con eJPT y Máster en Ciberseguridad e IA. Trabajo aplicaciones web, APIs y Active Directory; cuando termino una máquina o un proyecto publico el writeup o el informe con hallazgos, impacto y remediación.',
    status: 'Disponible · remoto UE o traslado',
    description:
      'Josué Villa Camacho, pentester con eJPT y Máster en Ciberseguridad e IA. Pentesting de aplicaciones web, APIs y Active Directory, con writeups de HackTheBox y un informe de muestra.',
    about: [
      'Soy pentester y tengo un Máster en Ciberseguridad e IA. Llevo un año de práctica intensiva en seguridad ofensiva: aplicaciones web, APIs y Active Directory. Aprendo rompiendo sistemas en laboratorios, que es como entiendo de verdad cómo funcionan y cómo se protegen.',
      'He resuelto más de 75 máquinas de HackTheBox, con 13 writeups públicos, y he ejecutado cadenas completas de compromiso en Active Directory, incluido el abuso de la política de emisión de ADCS y la autenticación PKINIT. Documento cada paso con hallazgos, severidad, impacto y remediación.',
      'Busco incorporarme a un equipo de pentesting, red team o purple team, en remoto desde España o con traslado dentro de la UE. Soy ciudadano español (UE), trabajo en inglés y me organizo bien por mi cuenta y en equipo.',
    ],
    facts: [
      { label: 'Rol', value: 'Pentester · Web y AD' },
      { label: 'Formación', value: 'Máster en Ciberseguridad e IA (Evolve)' },
      { label: 'Certificación', value: 'eJPT · INE Security' },
      { label: 'Ubicación', value: '🇪🇸 España · UE' },
      { label: 'Disponibilidad', value: 'Inmediata · remoto UE o traslado' },
      { label: 'Idiomas', value: 'Español (nativo) · Inglés (B2)' },
    ],
    profile: { role: 'pentester · web y ad', education: 'máster en ciberseguridad e ia · evolve' },
  },

  en: {
    role: 'Penetration Tester · Web & Active Directory',
    headline: 'Web and Active Directory pentesting, every step documented.',
    pitch:
      'Penetration tester with the eJPT and an MSc in Cybersecurity & AI. I work on web applications, APIs and Active Directory; when I finish a machine or a project I publish the write-up or the report with findings, impact and remediation.',
    status: 'Available · EU remote or relocation',
    description:
      'Josué Villa Camacho, penetration tester with the eJPT and an MSc in Cybersecurity & AI. Web, API and Active Directory pentesting, with HackTheBox write-ups and a sample report.',
    about: [
      "I'm a penetration tester with an MSc in Cybersecurity & AI. I have one year of intensive hands-on offensive security practice across web applications, APIs and Active Directory. I learn by breaking systems in labs, which is how I really understand how they work and how they are defended.",
      "I've solved more than 75 HackTheBox machines, with 13 public write-ups, and I've executed full Active Directory attack chains, including abuse of the ADCS issuance policy and PKINIT authentication. I document every step with findings, severity, impact and remediation.",
      "I'm looking to join a pentest, red team or purple team, either remote from Spain or with relocation within the EU. I'm an EU citizen, I work in English, and I'm organised both independently and in a team.",
    ],
    facts: [
      { label: 'Role', value: 'Penetration Tester · Web & AD' },
      { label: 'Education', value: 'MSc in Cybersecurity & AI (Evolve)' },
      { label: 'Certification', value: 'eJPT · INE Security' },
      { label: 'Location', value: '🇪🇸 Spain · EU' },
      { label: 'Availability', value: 'Immediate · EU remote or relocation' },
      { label: 'Languages', value: 'Spanish (native) · English (B2)' },
    ],
    profile: { role: 'penetration tester · web & ad', education: 'msc cybersecurity & ai · evolve' },
  },
};

export const githubUrl = `https://github.com/${site.links.github}`;
export const linkedinUrl = `https://www.linkedin.com/in/${site.links.linkedin}`;
export const htbUrl = site.htb.url;
