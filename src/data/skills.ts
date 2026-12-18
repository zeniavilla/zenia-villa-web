export type SkillCategory = 'core' | 'architecture' | 'tooling';

export interface Skill {
  label: string;
  category: SkillCategory;
  /** Shown in the home page "Currently working with" row. */
  featured: boolean;
  /** Shorter label for the home page row, when the full label is long. */
  featuredLabel?: string;
}

export const SKILLS: Skill[] = [
  // Core Frontend
  { label: 'React', category: 'core', featured: true },
  { label: 'TypeScript', category: 'core', featured: true },
  { label: 'JavaScript', category: 'core', featured: false },
  { label: 'Node.js', category: 'core', featured: true },
  { label: 'HTML', category: 'core', featured: false },
  { label: 'CSS/Sass', category: 'core', featured: false },
  { label: 'Tailwind CSS', category: 'core', featured: false },
  { label: 'Lit / Web Components', category: 'core', featured: false },
  { label: 'WCAG Accessibility', category: 'core', featured: false },
  // Architecture, State & Performance
  { label: 'Frontend Architecture', category: 'architecture', featured: false },
  { label: 'Domain-Specific State Architecture', category: 'architecture', featured: false },
  { label: 'MobX', category: 'architecture', featured: true },
  { label: 'Client Caching & Request Deduplication', category: 'architecture', featured: false },
  { label: 'Code Splitting & Lazy Loading', category: 'architecture', featured: false },
  { label: 'Web Workers', category: 'architecture', featured: false },
  { label: 'REST APIs', category: 'architecture', featured: false },
  { label: 'API Design', category: 'architecture', featured: false },
  // UI Systems & Tooling
  { label: 'Carbon Design System', category: 'tooling', featured: false },
  { label: 'Mantine UI', category: 'tooling', featured: false, featuredLabel: 'Mantine' },
  { label: 'shadcn/ui', category: 'tooling', featured: false },
  { label: 'Figma', category: 'tooling', featured: false },
  { label: 'Vite', category: 'tooling', featured: false },
  { label: 'Webpack', category: 'tooling', featured: false },
  { label: 'React Testing Library', category: 'tooling', featured: false },
  { label: 'Git', category: 'tooling', featured: false },
  { label: 'GitHub Actions', category: 'tooling', featured: false },
  { label: 'LLM Workflow & CLI Tooling (Claude)', category: 'tooling', featured: true, featuredLabel: 'Claude' },
];

export const SKILL_GROUPS: { label: string; category: SkillCategory }[] = [
  { label: 'Core Frontend', category: 'core' },
  { label: 'Architecture, State & Performance', category: 'architecture' },
  { label: 'UI Systems & Tooling', category: 'tooling' },
];
