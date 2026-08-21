import { skillCategories, marqueeSkills } from '../../data/skills';
import SectionHeader from '../ui/SectionHeader';
import GlassCard from '../ui/GlassCard';
import TechTag from '../ui/TechTag';
import Reveal from '../ui/Reveal';

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 md:py-32 bg-bg overflow-hidden">
      {/* Top Hairline Separator */}
      <div className="section-divider absolute top-0 left-0" />

      <div className="max-w-container mx-auto px-6 md:px-10 relative z-10">
        <SectionHeader
          eyebrow="TECHNICAL ARSENAL"
          title="Curated skill set engineered for scalability"
          highlightWord="skill set"
          subtitle="Battle-tested tools and frameworks I leverage to design, develop, and maintain high-performance software."
        />

        {/* Grouped Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {skillCategories.map((cat, idx) => (
            <Reveal key={cat.category} delay={idx * 0.06}>
              <GlassCard className="h-full flex flex-col">
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-panel-brd">
                  <h3 className="font-display font-bold text-lg text-text">
                    {cat.category}
                  </h3>
                  <span className="text-xs font-mono text-violet font-semibold">
                    0{idx + 1}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2.5 mt-auto">
                  {cat.skills.map((skill) => (
                    <TechTag key={skill} name={skill} size="md" />
                  ))}
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>

        {/* Infinite Brand-Coloured Logo Marquee Strip */}
        <div className="pt-8 border-t border-panel-brd">
          <div className="text-center mb-6">
            <span className="font-mono text-xs text-muted uppercase tracking-widest">
              Technologies in Motion
            </span>
          </div>

          <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
            <div className="flex gap-4 py-3 animate-marquee hover:[animation-play-state:paused] whitespace-nowrap w-max">
              {/* Double the list to ensure seamless infinite looping */}
              {[...marqueeSkills, ...marqueeSkills].map((tech, idx) => (
                <TechTag
                  key={`${tech}-${idx}`}
                  name={tech}
                  size="md"
                  className="shadow-sm"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
