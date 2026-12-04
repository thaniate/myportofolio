import {motion} from 'motion/react';
import {ArrowUpRight} from 'lucide-react';
import {PROJECTS, ProjectItem} from '../data/portfolioData';
import {ProjectCard, isValidExternalUrl} from './ProjectCard';

const CATEGORIES = [
  'All',
  'Live Projects',
  'Business & Technology',
  'Web Development',
  'Entrepreneurship',
  'Creative',
] as const;

interface WorkSectionProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  onOpenProjectDetails: (project: ProjectItem) => void;
}

export function WorkSection({
  selectedCategory,
  onSelectCategory,
  onOpenProjectDetails,
}: WorkSectionProps) {
  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : selectedCategory === 'Live Projects'
        ? PROJECTS.filter((project) => isValidExternalUrl(project.websiteUrl))
        : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <section id="work" className="py-20 sm:py-28 border-b border-[#171717]/12">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <div className="flex items-baseline gap-3">
              <h2 className="font-display text-5xl sm:text-7xl font-extrabold uppercase tracking-tight text-[#171717] leading-[0.9]">
                MY WORK
              </h2>
              <span className="font-script text-4xl sm:text-5xl text-[#FF9C60] leading-none">
                includes
              </span>
            </div>
            <p className="mt-3 max-w-xl text-sm sm:text-base text-[#666666] leading-relaxed">
              Selected digital products, web builds, entrepreneurial initiatives, and
              creative projects. Click any project card to launch its website or inspect
              project details.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSelectCategory('All')}
            className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase border border-[#171717] bg-white text-[#171717] hover:bg-[#171717] hover:text-[#F8F7F3] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            VIEW ALL PROJECTS
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Interactive Category Filter Controls */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-2 pb-8 mb-8 border-b border-[#171717]/12"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`px-4 py-2 text-xs font-semibold tracking-[0.1em] uppercase transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer border ${
                  isActive
                    ? 'bg-[#171717] text-[#F8F7F3] border-[#171717]'
                    : 'bg-white/70 text-[#666666] border-[#171717]/15 hover:border-[#171717] hover:text-[#171717]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Project Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              initial={{opacity: 0, y: 16}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.1}}
              transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
              className="h-full"
            >
              <ProjectCard
                project={project}
                onOpenDetails={onOpenProjectDetails}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
