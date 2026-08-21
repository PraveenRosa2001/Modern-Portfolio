import {
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiRedux,
  SiBootstrap,
  SiMui,
  SiDotnet,
  SiNodedotjs,
  SiExpress,
  SiGraphql,
  SiFlutter,
  SiMysql,
  SiFirebase,
  SiJsonwebtokens,
  SiChartdotjs,
  SiGit,
  SiGithub,
  SiGmail
} from 'react-icons/si';

import {
  FaJava,
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
  FaCss3Alt,
  FaDatabase
} from 'react-icons/fa';

import {
  TbBrandCSharp
} from 'react-icons/tb';

import {
  Network,
  Database,
  ShieldCheck,
  Workflow,
  Zap,
  MapPin,
  ExternalLink,
  Download,
  Code2
} from 'lucide-react';

export const TECH_MAP = {
  'JavaScript': { icon: SiJavascript, color: '#F7DF1E' },
  'JavaScript (ES6+)': { icon: SiJavascript, color: '#F7DF1E' },
  'TypeScript': { icon: SiTypescript, color: '#3178C6' },
  'Java': { icon: FaJava, color: '#E76F00' },
  'C#': { icon: TbBrandCSharp, color: '#9B4F96' },
  'HTML5': { icon: SiHtml5, color: '#E34F26' },
  'CSS3': { icon: FaCss3Alt, color: '#1572B6' },
  'React.js': { icon: SiReact, color: '#61DAFB' },
  'ReactJs': { icon: SiReact, color: '#61DAFB' },
  'Next.js': { icon: SiNextdotjs, color: '#E5E7EB' },
  'Tailwind CSS': { icon: SiTailwindcss, color: '#38BDF8' },
  'Redux Toolkit': { icon: SiRedux, color: '#764ABC' },
  'Bootstrap': { icon: SiBootstrap, color: '#7952B3' },
  'Material UI': { icon: SiMui, color: '#007FFF' },
  'ASP.NET': { icon: SiDotnet, color: '#512BD4' },
  'ASP.NET / .NET Core': { icon: SiDotnet, color: '#512BD4' },
  '.NET Core': { icon: SiDotnet, color: '#512BD4' },
  'Node.js': { icon: SiNodedotjs, color: '#5FA04E' },
  'Express.js': { icon: SiExpress, color: '#94A3B8' },
  'REST APIs': { icon: Network, color: '#22D3EE' },
  'GraphQL': { icon: SiGraphql, color: '#E10098' },
  'React Native': { icon: SiReact, color: '#61DAFB' },
  'Flutter': { icon: SiFlutter, color: '#54C5F8' },
  'MSSQL': { icon: Database, color: '#CC2927' },
  'MySQL': { icon: SiMysql, color: '#4479A1' },
  'Oracle': { icon: FaDatabase, color: '#F80000' },
  'Firebase': { icon: SiFirebase, color: '#FFCA28' },
  'JWT Auth': { icon: SiJsonwebtokens, color: '#FB015B' },
  'JWT Authentication': { icon: SiJsonwebtokens, color: '#FB015B' },
  'Role-Based Access Control': { icon: ShieldCheck, color: '#FBBF24' },
  'Chart.js': { icon: SiChartdotjs, color: '#FF6384' },
  'Git': { icon: SiGit, color: '#F05032' },
  'GitHub': { icon: FaGithub, color: '#A855F7' },
  'UML Diagrams': { icon: Workflow, color: '#22D3EE' },
  'Agile': { icon: Zap, color: '#4ADE80' }
};

export const SOCIAL_MAP = {
  GitHub: { icon: FaGithub, color: '#A855F7' },
  LinkedIn: { icon: FaLinkedin, color: '#0A66C2' },
  Email: { icon: SiGmail, color: '#EA4335' },
  WhatsApp: { icon: FaWhatsapp, color: '#25D366' },
  Phone: { icon: FaWhatsapp, color: '#25D366' },
  Location: { icon: MapPin, color: '#F43F5E' },
  ExternalLink: { icon: ExternalLink, color: '#22D3EE' },
  Download: { icon: Download, color: '#FBBF24' }
};

export function getTechInfo(techName) {
  if (TECH_MAP[techName]) {
    return TECH_MAP[techName];
  }
  return { icon: Code2, color: '#7C5CFF' };
}
