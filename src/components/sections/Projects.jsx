import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';
import { ExternalLink, Lock, Calendar, Layers, ArrowUpRight } from 'lucide-react';
import { projects, projectCategories } from '../../data/projects';
import SectionHeader from '../ui/SectionHeader';
import GlassCard from '../ui/GlassCard';
import TechTag from '../ui/TechTag';
import StatusChip from '../ui/StatusChip';
import Reveal from '../ui/Reveal';

function ProjectImage({ project }) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !project.image) {
    return (
      <div
        className="w-full h-48 sm:h-52 rounded-xl relative overflow-hidden flex flex-col items-center justify-center p-6 text-center border border-panel-brd"
        style={{
          background: `linear-gradient(135deg, ${project.accentColor}25 0%, rgba(12, 16, 36, 0.9) 100%)`
        }}
      >
        <div className="absolute inset-0 bg-grid-pattern opacity-30" />
        <div
          style={{
            borderColor: `${project.accentColor}50`,
            color: project.accentColor,
            boxShadow: `0 0 30px ${project.accentColor}30`
          }}
          className="w-14 h-14 rounded-2xl bg-panel border-2 flex items-center justify-center font-display font-extrabold text-xl mb-3 relative z-10"
        >
          {project.initials}
        </div>
        <span className="font-display font-bold text-base text-text relative z-10 px-4 line-clamp-1">
          {project.title.split('—')[0]}
        </span>
        <span className="font-mono text-xs text-muted mt-1 relative z-10 line-clamp-1">
          {project.tag}
        </span>
      </div>
    );
  }

  return (
    <div className="w-full h-48 sm:h-52 rounded-xl overflow-hidden relative group/img border border-panel-brd bg-bg-elev">
      <img
        src={project.image}
        alt={project.title}
        onError={() => setHasError(true)}
        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/img:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent opacity-60" />
    </div>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProjects = projects.filter((p) => {
    if (activeCategory === 'all') return true;
    if (activeCategory === 'industry') return p.category === 'industry' || p.category === 'group';
    return p.category === activeCategory;
  });

  return (
    <section id="projects" className="relative py-24 md:py-32 bg-bg overflow-hidden">
      {/* Top Hairline Separator */}
      <div className="section-divider absolute top-0 left-0" />

      <div className="max-w-container mx-auto px-6 md:px-10 relative z-10">
        <SectionHeader
          eyebrow="FEATURED PORTFOLIO"
          title="Engineered solutions with real-world impact"
          highlightWord="solutions"
          subtitle="From luxury resort reservation systems and e-commerce platforms to IoT garbage management and billing engines."
        />

        {/* Filter Pills */}
        {/* <div className="flex justify-center mb-12">
          <div className="inline-flex items-center gap-1.5 p-1.5 rounded-pill bg-panel border border-panel-brd backdrop-blur-md flex-wrap justify-center">
            {projectCategories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative px-4 py-2 text-xs font-mono font-semibold uppercase tracking-wider rounded-pill transition-colors focus-visible:outline-cyan ${
                    isActive ? 'text-white' : 'text-muted hover:text-text'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeProjectFilter"
                      className="absolute inset-0 rounded-pill shadow-[0_0_20px_rgba(124,92,255,0.4)]"
                      style={{ background: 'var(--grad-brand)' }}
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div> */}

        {/* 2x3 Project Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16"
        >
          <AnimatePresence>
            {filteredProjects.map((project) => {
              const liveUrl = project.live || project.website;

              return (
                <motion.div
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35 }}
                  className="h-full"
                >
                  <GlassCard
                    spotlightColor={`${project.accentColor}25`}
                    className="h-full flex flex-col justify-between p-6 sm:p-7"
                  >
                    <div className="flex flex-col h-full justify-between">
                      <div>
                        {/* Visual Media / Screenshot Banner */}
                        <div className="mb-5">
                          <ProjectImage project={project} />
                        </div>

                        {/* Header Tags & Status */}
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-pill bg-panel border border-panel-brd font-mono text-[11px] font-medium text-cyan uppercase tracking-wider">
                            <Layers className="w-3 h-3 text-cyan" />
                            {project.tag}
                          </span>

                          <div className="flex items-center gap-2">
                            <span className="inline-flex items-center gap-1 font-mono text-xs text-muted">
                              <Calendar className="w-3 h-3" />
                              {project.period}
                            </span>
                            <StatusChip
                              status={project.status}
                              variant={project.status === 'LIVE' ? 'live' : 'production'}
                            />
                          </div>
                        </div>

                        {/* Title */}
                        <h3 className="text-lg md:text-xl font-display font-bold text-text mb-3 hover:text-cyan transition-colors line-clamp-2">
                          {project.title}
                        </h3>

                        {/* Description */}
                        <p className="text-text/90 text-xs sm:text-sm leading-relaxed mb-6 line-clamp-8 text-justify">
                          {project.description}
                        </p>
                      </div>

                      <div>
                        {/* Tech Tags */}
                        <div className="pt-4 border-t border-panel-brd mb-5">
                          <div className="flex flex-wrap gap-1.5">
                            {project.tech.map((t) => (
                              <TechTag key={t} name={t} size="sm" />
                            ))}
                          </div>
                        </div>

                        {/* Action Buttons & Links */}
                        <div className="flex flex-wrap items-center gap-3">
                          {project.repo ? (
                            <a
                              href={project.repo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-btn bg-[#A855F7]/10 border border-[#A855F7]/30 text-[#A855F7] hover:bg-[#A855F7]/20 hover:border-[#A855F7]/60 hover:shadow-[0_0_20px_rgba(168,85,247,0.35)] hover:-translate-y-0.5 text-xs font-mono font-semibold transition-all duration-200"
                            >
                              <FaGithub className="w-3.5 h-3.5" />
                              <span>Source Code</span>
                              <ArrowUpRight className="w-3 h-3" />
                            </a>
                          ) : (
                            <div className="inline-flex items-center gap-1.5 px-3 py-2 rounded-btn bg-panel border border-panel-brd text-muted text-xs font-mono select-none">
                              <Lock className="w-3.5 h-3.5 text-muted/80" />
                              <span>PRIVATE REPOSITORY</span>
                            </div>
                          )}

                          {liveUrl ? (
                            <a
                              href={liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-btn bg-cyan/10 border border-cyan/30 text-cyan hover:bg-cyan/20 hover:border-cyan/60 hover:shadow-[0_0_20px_rgba(34,211,238,0.35)] hover:-translate-y-0.5 text-xs font-mono font-semibold transition-all duration-200"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                              <span>Live Demo</span>
                            </a>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Bottom GitHub Profile Link */}
        <Reveal className="text-center">
          <a
            href="https://github.com/PraveenRosa2001"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-6 py-3.5 rounded-btn bg-[#A855F7]/10 border border-[#A855F7]/30 text-[#A855F7] hover:bg-[#A855F7]/20 hover:border-[#A855F7]/60 hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] hover:-translate-y-1 font-display font-semibold text-sm transition-all duration-200"
          >
            <FaGithub className="w-5 h-5" />
            <span>View All Repositories on GitHub</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
