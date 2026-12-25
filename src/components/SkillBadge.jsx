import { FaJava } from 'react-icons/fa'
import { TbBrandCSharp, TbBrandOpenai } from 'react-icons/tb'
import {
  SiPython, SiC, SiJavascript, SiHtml5, SiCss, SiReact, SiVite,
  SiNodedotjs, SiExpress, SiFastapi, SiMongodb, SiMysql,
  SiGooglegemini, SiUnity, SiBlender, SiGit, SiGithub,
} from 'react-icons/si'
import { Bot, BrainCircuit, ChartNetwork, Database, ScanEye, View } from 'lucide-react'

const skillIcons = {
  Python: [SiPython, '#77b7ed'],
  Java: [FaJava, '#f89820'],
  C: [SiC, '#9bbbf0'],
  'C#': [TbBrandCSharp, '#c096fb'],
  JavaScript: [SiJavascript, '#f7df1e'],
  SQL: [Database, '#84cbff'],
  HTML: [SiHtml5, '#f57452'],
  CSS: [SiCss, '#ad9aff'],
  'React.js': [SiReact, '#61dafb'],
  Vite: [SiVite, '#b89aff'],
  'Node.js': [SiNodedotjs, '#8bd571'],
  'Express.js': [SiExpress, '#f1f5f9'],
  FastAPI: [SiFastapi, '#46dec3'],
  MongoDB: [SiMongodb, '#55dd83'],
  MySQL: [SiMysql, '#84c4e8'],
  'Machine Learning': [BrainCircuit, '#a8a3ff'],
  'Computer Vision': [ScanEye, '#82daff'],
  'Gemini API': [SiGooglegemini, '#9eafff'],
  Whisper: [TbBrandOpenai, '#f1f5f9'],
  'Hermes Agent': [Bot, '#f9bc73'],
  'Unity 3D': [SiUnity, '#f1f5f9'],
  'AR Foundation': [SiUnity, '#c6d8ff'],
  ARCore: [View, '#81cfff'],
  Blender: [SiBlender, '#f6944d'],
  Git: [SiGit, '#fa8266'],
  GitHub: [SiGithub, '#f1f5f9'],
  Celonis: [ChartNetwork, '#a7a9ff'],
}

export default function SkillBadge({ name }) {
  const [Icon, color] = skillIcons[name] ?? [null, null]

  return (
    <span className="skill-badge">
      {Icon && <Icon style={{ color }} aria-hidden="true" focusable="false" />}
      {name}
    </span>
  )
}
