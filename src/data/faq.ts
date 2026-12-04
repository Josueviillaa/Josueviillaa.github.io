export interface FaqItem {
  q: string;
  a: string;
}

export const faq: Record<'es' | 'en', FaqItem[]> = {
  es: [
    {
      q: '¿Tienes disponibilidad inmediata?',
      a: 'Sí. Disponibilidad inmediata, en remoto desde España o con traslado dentro de la UE.',
    },
    {
      q: '¿Necesitas visado para trabajar en la UE?',
      a: 'No. Soy ciudadano español (UE) y España es miembro de la OTAN; puedo trabajar en cualquier país de la UE sin patrocinio.',
    },
    {
      q: '¿Qué puestos buscas?',
      a: 'Pentester junior, red team, purple team, AppSec o análisis de vulnerabilidades. También prácticas que puedan convertirse en un puesto.',
    },
    {
      q: '¿Cuál es tu nivel de inglés?',
      a: 'B2, con inglés técnico de trabajo: documentación, informes y entrevistas.',
    },
    {
      q: '¿Qué herramientas dominas?',
      a: 'Burp Suite, Nmap, ffuf, sqlmap, Impacket, NetExec, Certipy, BloodHound, chisel, hashcat y John; scripting en Python, Bash y PowerShell.',
    },
    {
      q: '¿Tienes experiencia profesional?',
      a: 'Un año de práctica intensiva en laboratorio y proyectos propios, con más de 75 máquinas, 13 writeups y un informe de muestra. Sería mi primer puesto profesional.',
    },
    {
      q: '¿Puedo ver un informe de muestra?',
      a: 'Sí. El informe RedEye está publicado e incluye cinco hallazgos con severidad, impacto y remediación.',
    },
    {
      q: '¿Remoto o presencial?',
      a: 'Remoto desde España o traslado dentro de la UE. También valoro un modelo híbrido si el equipo está en España.',
    },
  ],
  en: [
    {
      q: 'Are you available immediately?',
      a: 'Yes. Immediate availability, remote from Spain or with relocation within the EU.',
    },
    {
      q: 'Do you need a visa to work in the EU?',
      a: 'No. I am a Spanish (EU) citizen and Spain is a NATO member; I can work in any EU country without sponsorship.',
    },
    {
      q: 'What roles are you looking for?',
      a: 'Junior penetration tester, red team, purple team, AppSec or vulnerability management. I am also open to internships that can convert into a permanent role.',
    },
    {
      q: 'What is your English level?',
      a: 'B2, with working technical English: documentation, reports and interviews.',
    },
    {
      q: 'Which tools do you use?',
      a: 'Burp Suite, Nmap, ffuf, sqlmap, Impacket, NetExec, Certipy, BloodHound, chisel, hashcat and John; scripting in Python, Bash and PowerShell.',
    },
    {
      q: 'Do you have professional experience?',
      a: 'One year of intensive hands-on lab and self-directed project work, with 75+ machines, 13 write-ups and a sample report. This would be my first professional role.',
    },
    {
      q: 'Can I see a sample report?',
      a: 'Yes. The RedEye report is published and includes five findings with severity, impact and remediation.',
    },
    {
      q: 'Remote or on-site?',
      a: 'Remote from Spain or relocation within the EU. I would also consider a hybrid setup if the team is based in Spain.',
    },
  ],
};
