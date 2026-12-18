import { Link } from 'react-router';
import { ArrowUpRight, Mail } from 'lucide-react';
import { ZvTerminal } from '@/web-components/react/ZvTerminal';
import { ZvSkillChip } from '@/web-components/react/ZvSkillChip';
import { SKILLS } from '@/data/skills';
import GitHubIcon from '@/components/icons/GitHubIcon.tsx';
import LinkedInIcon from '@/components/icons/LinkedInIcon.tsx';

const HERO_STRINGS = [
  'Senior software engineer',
  'Frontend architect',
  'Systems thinker',
  'Pairs with AI',
];

const SOCIAL_LINKS = [
  { icon: GitHubIcon, href: 'https://github.com/zeniavilla', label: 'GitHub' },
  { icon: LinkedInIcon, href: 'https://www.linkedin.com/in/zeniavilla', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:zavilla90@gmail.com', label: 'Email' },
];

const DOORWAYS = [
  {
    to: '/work',
    eyebrow: 'Selected work',
    title: 'See the work',
    description: 'Projects from IBM, Eluvio, and my own experiments.',
  },
  {
    to: '/about',
    eyebrow: 'About',
    title: 'Learn more about me',
    description: 'From retail and product design to frontend architecture.',
  },
];

export default function Home() {
  const featuredSkills = SKILLS.filter(s => s.featured);

  return (
    <div>
      {/* Hero */}
      <section className="px-8 md:px-10 lg:px-12 pt-12 md:pt-20 lg:pt-24 pb-12 md:pb-16 max-w-5xl mx-auto">
        <div className="space-y-6">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Based in the Bay Area
          </p>
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-light text-foreground tracking-tight">
            Zenia Villa
          </h1>
          <div className="text-xl md:text-2xl lg:text-3xl font-light text-muted-foreground min-h-[2rem]">
            <ZvTerminal strings={HERO_STRINGS} speed={65} loop />
          </div>
          <div className="flex flex-wrap gap-3 pt-4">
            {SOCIAL_LINKS.map(link => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:border-foreground hover:bg-muted text-muted-foreground hover:text-foreground transition-all duration-200 font-light text-sm"
                aria-label={link.label}
              >
                <link.icon width={16} height={16} />
                <span>{link.label}</span>
              </a>
            ))}
          </div>
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2">
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground mr-1">
              Currently working with
            </span>
            {featuredSkills.map(skill => (
              <ZvSkillChip key={skill.label} label={skill.featuredLabel ?? skill.label} />
            ))}
          </div>
        </div>
      </section>

      {/* Doorways */}
      <section className="px-8 md:px-10 lg:px-12 pb-16 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {DOORWAYS.map(door => (
            <Link
              key={door.to}
              to={door.to}
              className="group flex flex-col justify-between gap-10 md:gap-16 p-6 md:p-8 rounded-2xl border border-border hover:border-foreground/40 hover:bg-muted/40 hover:-translate-y-1 transition-all duration-300 ease-in-out"
            >
              <div className="flex items-start justify-between gap-4">
                <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  {door.eyebrow}
                </p>
                <ArrowUpRight
                  size={20}
                  className="text-muted-foreground group-hover:text-foreground group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300"
                />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-light text-foreground mb-2">
                  {door.title}
                </h2>
                <p className="text-base font-light text-muted-foreground">{door.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
