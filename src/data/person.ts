export interface PersonStat {
  value: string;
  label: string;
}

export interface ExperienceEntry {
  title: string;
  period: string;
  company: string;
  location: string;
  bullets: string[];
}

export interface Skill {
  title: string;
  description: string;
}

export interface EducationEntry {
  institution: string;
  description: string;
  period: string;
}

export interface Language {
  name: string;
  proficiency: string;
  description: string;
}

export interface PersonAddress {
  locality: string;
  region: string;
  country: string;
}

export interface Person {
  name: string;
  jobTitle: string;
  description: string;
  email: string;
  workEmail: string;
  phoneDisplay: string;
  phoneHref: string;
  url: string;
  address: PersonAddress;
  addressDisplay: string;
  worksFor: string;
  employerLocation: string;
  linkedinUrl: string;
  githubUrl: string;
  sameAs: string[];
  knowsAbout: string[];
  stats: PersonStat[];
  experience: ExperienceEntry[];
  skills: Skill[];
  education: EducationEntry[];
  languages: Language[];
}

export const person: Person = {
  name: 'Vinod Kumar Rodda',
  jobTitle: 'Quality Analyst',
  description:
    'Quality Analyst with 3+ years in call monitoring, quality auditing, and performance coaching within BPO environments. Skilled in finding root causes of quality gaps, building KPI dashboards, and lifting agent performance through data-driven insights and process optimization.',
  email: 'roddavinod99@gmail.com',
  workEmail: 'vinod.rodda@devstackio.com',
  phoneDisplay: '+91-8897325746',
  phoneHref: 'tel:+918897325746',
  url: 'https://roddavinod99.github.io/CV/',
  address: {
    locality: 'Hyderabad',
    region: 'Telangana',
    country: 'IN',
  },
  addressDisplay: 'KPHB Colony, Kukatpally, Hyderabad, Telangana, India',
  worksFor: 'Essencea Infoserv',
  employerLocation: 'Gachibowli, Hyderabad',
  linkedinUrl: 'https://www.linkedin.com/in/vinodkumarrodda/',
  githubUrl: 'https://github.com/roddavinod99',
  sameAs: [
    'https://www.linkedin.com/in/vinodkumarrodda/',
    'https://github.com/roddavinod99',
    'https://www.devstackio.com/',
    'https://tools.devstackio.com/',
  ],
  knowsAbout: [
    'Quality Assurance',
    'Call Quality Auditing',
    'Root Cause Analysis',
    'Process Improvement',
    'Agent Coaching',
    'KPI Dashboard Development',
    'Ameyo',
    'Microsoft Excel',
    'Google Sheets',
  ],
  stats: [
    { value: '3+ yrs', label: 'QA experience' },
    { value: '30+ / day', label: 'call audits' },
    { value: '95%+', label: 'audit accuracy' },
    { value: '25+', label: 'agents coached' },
  ],
  experience: [
    {
      title: 'Call Quality Analyst',
      period: 'Jan 2023 - Feb 2026',
      company: 'Essencea Infoserv',
      location: 'Gachibowli, Hyderabad',
      bullets: [
        'Conducted 30+ daily quality audits of customer calls against client guidelines and quality frameworks.',
        'Evaluated 25+ agents on compliance, communication and process adherence; delivered actionable coaching.',
        'Designed a real-time KPI dashboard in Excel + Google Sheets; cut manual reporting 60%.',
        'Used Ameyo to review recordings across multiple quality parameters.',
        'Ran RCA on recurring defects and recommended process fixes; joined calibration sessions for consistent scoring.',
        'Maintained 95%+ audit accuracy with consistent framework application.',
      ],
    },
    {
      title: 'Customer Care Professional',
      period: 'Aug 2022 - Jan 2023',
      company: 'Essencea Infoserv',
      location: 'Gachibowli, Hyderabad',
      bullets: [
        'Handled high-volume inbound calls while holding consistently high CSAT.',
        'Followed SOPs and quality guidelines for accurate, compliant resolution.',
        'Kept comprehensive documentation and compliance standards on every interaction.',
      ],
    },
  ],
  skills: [
    {
      title: 'Quality Assurance & Auditing',
      description: 'Quality audit frameworks, call calibration, compliance sampling.',
    },
    {
      title: 'Microsoft Excel (Advanced)',
      description: 'KPI dashboard development and reporting.',
    },
    {
      title: 'Google Sheets & IMPORTRANGE',
      description: 'Real-time data integration across sources.',
    },
    {
      title: 'Root Cause Analysis (RCA)',
      description: 'Analysis of recurring issues, defect-reduction recommendations.',
    },
    {
      title: 'Process Improvement & Coaching',
      description: 'Actionable feedback and coaching sessions that lift performance.',
    },
    {
      title: 'Ameyo + Call Calibration',
      description: 'Call monitoring and QA workflows. Verint - familiar.',
    },
    {
      title: 'Quality metrics I track',
      description: 'CSAT | AHT | FCR | QA scorecards - the four numbers every quality story hangs on.',
    },
    {
      title: 'Methodologies',
      description: 'Root Cause Analysis (RCA), process improvement, quality framework implementation.',
    },
    {
      title: 'Core competencies',
      description: 'Agent coaching, performance management, compliance monitoring, calibration.',
    },
  ],
  education: [
    {
      institution: 'Malla Reddy College of Engineering, Hyderabad',
      description:
        'B.Tech in Computer Science and Engineering - analytical thinking that powers my dashboards and RCA.',
      period: '2017 - 2021 | Course Incomplete',
    },
    {
      institution: 'Sri Chaitanya Junior College, Kukatpally',
      description: 'Intermediate in Mathematics and Science - where structured problem-solving started.',
      period: '2015 - 2017',
    },
  ],
  languages: [
    {
      name: 'English',
      proficiency: 'Fluent',
      description: 'Audit-ready business communication.',
    },
    {
      name: 'Hindi',
      proficiency: 'Fluent',
      description: 'Customer & team conversations.',
    },
    {
      name: 'Telugu',
      proficiency: 'Native',
      description: 'First language, full nuance.',
    },
  ],
};
