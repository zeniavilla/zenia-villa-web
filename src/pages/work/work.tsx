import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import SectionTitle from '@/components/section-title/section-title.tsx';
import { ZvSkillChip } from '@/web-components/react/ZvSkillChip';
import { PROJECTS, colorClasses, type ProjectCategory, type ProjectDiagram } from '@/data/projects';
import { DIAGRAMS } from '@/components/diagrams';

type FilterOption = 'all' | ProjectCategory;

const FILTER_OPTIONS: { label: string; value: FilterOption }[] = [
  { label: 'All', value: 'all' },
  { label: 'IBM', value: 'work-ibm' },
  { label: 'Eluvio', value: 'work-eluvio' },
  { label: 'Personal', value: 'personal' },
  { label: 'Self', value: 'meta' },
];

interface ProjectCardProps {
  id: string;
  color: string;
  title: string;
  image?: string;
  diagram?: ProjectDiagram;
  year: string;
  description: string;
  technologies: string[];
  aiAssisted?: boolean;
}

function ProjectCard({
  id,
  color,
  title,
  image,
  diagram,
  year,
  description,
  technologies,
  aiAssisted,
}: ProjectCardProps) {
  const navigate = useNavigate();
  const Thumbnail = diagram ? DIAGRAMS[diagram].thumbnail : undefined;

  return (
    <article className="group">
      <button
        className={`w-full block cursor-pointer p-4 md:p-5 lg:p-6 rounded-2xl transition-all duration-300 text-left hover:bg-muted/50 hover:-translate-y-1 hover:shadow-lg ${colorClasses[color]?.background ?? ''}`}
        onClick={() => navigate(id)}
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
          <div className="md:col-span-4">
            {image ? (
              <img
                src={image}
                alt={`Preview of ${title}`}
                className="rounded-sm w-full"
                loading="lazy"
              />
            ) : Thumbnail ? (
              <Thumbnail />
            ) : (
              <div
                className={`w-full h-[80px] rounded-sm flex items-center justify-center ${colorClasses[color]?.background ?? 'bg-muted'}`}
              >
                <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
                  {year}
                </span>
              </div>
            )}
          </div>

          <div className="md:col-span-8 flex flex-col">
            <div className="flex items-center gap-x-3 gap-y-2 mb-2 flex-wrap">
              <h3 className="text-xl md:text-2xl font-light text-foreground">
                {title}
                {/* nbsp inside a nowrap span keeps the arrow attached to the last word */}
                <span className="whitespace-nowrap">
                  {'\u00a0'}
                  <ArrowUpRight
                    className={`inline-block align-middle ml-1 text-muted-foreground ${colorClasses[color]?.icon ?? ''}`}
                    height={16}
                    width={16}
                  />
                </span>
              </h3>
              {aiAssisted && <ZvSkillChip label="AI-assisted" variant="ai" />}
            </div>
            <p className="text-muted-foreground font-light leading-relaxed mb-4 flex-1 text-base">
              {description}
            </p>
            <div className="flex flex-wrap gap-2">
              {technologies.map(tech => (
                <ZvSkillChip key={tech} label={tech} />
              ))}
            </div>
          </div>
        </div>
      </button>
    </article>
  );
}

export default function Work() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');

  // Newest first; ties keep their order in PROJECTS.
  const filteredProjects = Object.values(PROJECTS)
    .filter(p => activeFilter === 'all' || p.category === activeFilter)
    .sort((a, b) => Number(b.year) - Number(a.year));

  // Only show filter tabs that actually have projects
  const availableFilters = FILTER_OPTIONS.filter(
    opt =>
      opt.value === 'all' ||
      Object.values(PROJECTS).some(p => p.category === opt.value)
  );

  return (
    <div className="max-w-5xl mx-auto px-8 md:px-10 lg:px-12 pb-6 md:pb-8">
      <SectionTitle
        title="Work"
        description="A collection of projects spanning my time at IBM, Eluvio, and beyond."
        border
      />

      {/* Filter */}
      <div className="flex flex-wrap gap-2 pt-8 md:pt-10 lg:pt-12 pb-2">
        {availableFilters.map(opt => (
          <button
            key={opt.value}
            onClick={() => setActiveFilter(opt.value)}
            className={`px-4 py-1.5 rounded-full font-mono text-xs uppercase tracking-wider transition-all duration-200 border ${
              activeFilter === opt.value
                ? 'border-foreground bg-foreground text-background'
                : 'border-border text-muted-foreground hover:border-foreground hover:text-foreground'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <section className="py-8 md:py-10 space-y-4 md:space-y-6">
        {filteredProjects.map(project => (
          <ProjectCard
            key={project.id}
            id={project.id}
            color={project.color}
            title={project.title}
            image={project.images?.preview.source}
            diagram={project.diagram}
            year={project.year}
            description={project.tagline}
            technologies={project.technologies}
            aiAssisted={project.aiAssisted}
          />
        ))}
        {filteredProjects.length === 0 && (
          <p className="text-muted-foreground font-light py-8">
            No projects in this category yet.
          </p>
        )}
      </section>
    </div>
  );
}
