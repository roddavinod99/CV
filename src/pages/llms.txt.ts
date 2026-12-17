import { person } from '../data/person';

export const prerender = true;

export function GET() {
  const site = 'https://roddavinod99.github.io/CV';
  const qaExp = person.stats.find((s) => s.label === 'QA experience')?.value ?? '3+ years';
  const audits = person.stats.find((s) => s.label === 'call audits')?.value ?? '30+ / day';
  const accuracy = person.stats.find((s) => s.label === 'audit accuracy')?.value ?? '95%+';
  const coached = person.stats.find((s) => s.label === 'agents coached')?.value ?? '25+';
  const current = person.experience[0];
  const previous = person.experience[1];
  const edu = person.education[0];
  const langs = person.languages.map((l) => `${l.name} (${l.proficiency})`).join(', ');
  const otherSites = person.sameAs.filter((u) => u.includes('devstackio'));

  const md = `# ${person.name} - ${person.jobTitle} Portfolio

> Portfolio of ${person.name}, ${person.jobTitle} specialising in call quality auditing, root cause analysis (RCA), agent coaching, and process improvement. ${qaExp} of experience in BPO contact centres, based in ${person.address.locality}, India.

## Key facts

- Quality Analyst at ${person.worksFor}, ${person.employerLocation} (${current.title}, ${current.period}; previously ${previous.title}, ${previous.period})
- ${audits} call audits per day at ${accuracy} audit accuracy; ${coached} agents coached
- Built a real-time KPI dashboard in Microsoft Excel and Google Sheets that cut manual reporting by 60%
- Tools and methods: Ameyo call monitoring, quality audit frameworks, call calibration, RCA, CSAT/AHT/FCR/QA scorecard metrics
- Education: ${edu.institution}, ${edu.period}
- Languages: ${langs}

## Pages

- [Portfolio](${site}/): experience, achievements, audit method, skills, education, and contact
- [Resume](${site}/resume.html): printable resume document
- [Resume PDF](${site}/${encodeURIComponent('Vinod_Kumar_Rodda_Quality_Analyst_Resume.pdf')}): downloadable resume (PDF)
- [Contact](${site}/contact.html): email, phone, and social profiles
- [Hobbies](${site}/hobbies.html): hobbies and interests

## Contact

- Email: ${person.email}
- Phone: ${person.phoneDisplay}
- LinkedIn: ${person.linkedinUrl}
- GitHub: ${person.githubUrl}

## Other websites by ${person.name}

- [DevStackIO](${otherSites[0] ?? 'https://www.devstackio.com/'}): blog on developer tools, AI, cloud and DevOps
- [DevStackIO Tools](${otherSites[1] ?? 'https://tools.devstackio.com/'}): free client-side developer tools
`;

  return new Response(md, { headers: { 'content-type': 'text/plain' } });
}
