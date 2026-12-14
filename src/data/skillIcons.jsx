import React from 'react';
import { FaPython, FaJs, FaReact, FaVuejs, FaNodeJs, FaGitAlt } from 'react-icons/fa';
import {
  SiTypescript,
  SiDart,
  SiCsharp,
  SiDjango,
  SiTailwindcss,
  SiDotnet,
  SiReactquery,
  SiFramer,
  SiCloudflare,
  SiFlutter,
  SiExpo,
  SiGodotengine,
  SiPostgresql,
  SiMongodb,
  SiMysql,
  SiSqlite,
  SiDocker,
  SiSupabase,
  SiRedis,
  SiJsonwebtokens,
  SiCelery,
} from 'react-icons/si';
import {
  FiCode,
  FiZap,
  FiLayers,
  FiShare2,
  FiAward,
  FiGlobe,
  FiCamera,
  FiMail,
  FiPhone,
  FiDownload,
  FiMapPin,
  FiTrendingUp,
  FiCpu,
} from 'react-icons/fi';
import { IoBasketballOutline } from 'react-icons/io5';

export const SKILL_ICON_META = {
  Python: { Icon: FaPython, color: '#60a5fa' },
  JavaScript: { Icon: FaJs, color: '#fde047' },
  TypeScript: { Icon: SiTypescript, color: '#60a5fa' },
  Dart: { Icon: SiDart, color: '#38bdf8' },
  'C#': { Icon: SiCsharp, color: '#c084fc' },
  'React 19': { Icon: FaReact, color: '#67e8f9' },
  'Vue.js': { Icon: FaVuejs, color: '#4ade80' },
  MEVN: { Icon: FaNodeJs, color: '#86efac' },
  Django: { Icon: SiDjango, color: '#4ade80' },
  'Django REST Framework': { Icon: SiDjango, color: '#86efac' },
  'Tailwind CSS': { Icon: SiTailwindcss, color: '#38bdf8' },
  'ASP.NET Core': { Icon: SiDotnet, color: '#a78bfa' },
  'TanStack Query': { Icon: SiReactquery, color: '#fb7185' },
  Motion: { Icon: SiFramer, color: '#f472b6' },
  Hono: { Icon: FiZap, color: '#ffb36b' },

  'React Native (Expo)': { Icon: SiExpo, color: '#fff6ee' },
  Flutter: { Icon: SiFlutter, color: '#60a5fa' },
  'Godot Engine': { Icon: SiGodotengine, color: '#7dd3fc' },

  PostgreSQL: { Icon: SiPostgresql, color: '#93c5fd' },
  MongoDB: { Icon: SiMongodb, color: '#4ade80' },
  MySQL: { Icon: SiMysql, color: '#7dd3fc' },
  SQLite: { Icon: SiSqlite, color: '#bae6fd' },
  'Cloudflare Workers & D1': { Icon: SiCloudflare, color: '#fb923c' },
  'Docker & Compose': { Icon: SiDocker, color: '#38bdf8' },
  'Git (GitHub)': { Icon: FaGitAlt, color: '#fb7185' },
  Supabase: { Icon: SiSupabase, color: '#34d399' },
  'Celery & Redis': { Icon: SiRedis, color: '#f87171' },
  'Modélisation UML': { Icon: FiShare2, color: '#e9d5ff' },
  'API RESTful (JWT)': { Icon: SiJsonwebtokens, color: '#fbbf24' },
};

export function SkillIcon({ name, className = 'text-sm shrink-0' }) {
  const entry = SKILL_ICON_META[name];
  if (!entry) {
    return <FiCode className={className} style={{ color: '#ffb36b' }} />;
  }
  const { Icon, color } = entry;
  return <Icon className={className} style={{ color }} />;
}

// Icons floating in 3D above each of the 6 districts in CityScene
export const DISTRICT_FLOATING_ICONS = [
  // District 0: Web & Langages (#f2a65a)
  [
    { label: 'React', Icon: FaReact, color: '#67e8f9' },
    { label: 'Python', Icon: FaPython, color: '#60a5fa' },
    { label: 'TypeScript', Icon: SiTypescript, color: '#60a5fa' },
    { label: 'Django', Icon: SiDjango, color: '#4ade80' },
    { label: 'Vue.js', Icon: FaVuejs, color: '#4ade80' },
    { label: 'Tailwind', Icon: SiTailwindcss, color: '#38bdf8' },
    { label: 'Hono', Icon: FiZap, color: '#ffb36b' },
    { label: 'JS', Icon: FaJs, color: '#fde047' },
  ],
  // District 1: Mobile & Jeu (#4fa8ff)
  [
    { label: 'Flutter', Icon: SiFlutter, color: '#60a5fa' },
    { label: 'Expo', Icon: SiExpo, color: '#fff6ee' },
    { label: 'Dart', Icon: SiDart, color: '#38bdf8' },
    { label: 'Godot', Icon: SiGodotengine, color: '#7dd3fc' },
  ],
  // District 2: Données, DevOps & Sécurité (#56d6a0)
  [
    { label: 'PostgreSQL', Icon: SiPostgresql, color: '#93c5fd' },
    { label: 'Docker', Icon: SiDocker, color: '#38bdf8' },
    { label: 'Workers D1', Icon: SiCloudflare, color: '#fb923c' },
    { label: 'MongoDB', Icon: SiMongodb, color: '#4ade80' },
    { label: 'Redis', Icon: SiCelery, color: '#86efac' },
    { label: 'Git', Icon: FaGitAlt, color: '#fb7185' },
    { label: 'JWT', Icon: SiJsonwebtokens, color: '#fbbf24' },
    { label: 'Supabase', Icon: SiSupabase, color: '#34d399' },
  ],
  // District 3: Projets (#c78bff)
  [
    { label: 'Cap Budget', Icon: FiZap, color: '#56d6a0' },
    { label: 'Famatsiana', Icon: FiLayers, color: '#c78bff' },
    { label: 'Sales Pro', Icon: FiTrendingUp, color: '#ffb36b' },
    { label: 'IA INSI', Icon: FiCpu, color: '#4fa8ff' },
  ],
  // District 4: Formations & Loisirs (#ff6f7d)
  [
    { label: 'INSI L2', Icon: FiAward, color: '#ffb36b' },
    { label: 'Langues', Icon: FiGlobe, color: '#ff6f7d' },
    { label: 'Photo', Icon: FiCamera, color: '#fde047' },
    { label: 'Basket', Icon: IoBasketballOutline, color: '#fb923c' },
  ],
  // District 5: Contact (#ffd166)
  [
    { label: 'Email', Icon: FiMail, color: '#ffd166' },
    { label: '034 16...', Icon: FiPhone, color: '#56d6a0' },
    { label: 'CV PDF', Icon: FiDownload, color: '#ffb36b' },
    { label: 'Tana MG', Icon: FiMapPin, color: '#fff6ee' },
  ],
];
