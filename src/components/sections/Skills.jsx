import { motion } from 'framer-motion';
import { skillCategories, technologies } from '../../data/skills';
import { fadeIn } from '../../lib/motion';
import SectionHeader from '../ui/SectionHeader';
import GlassCard from '../ui/GlassCard';
import TechTag from '../ui/TechTag';
import Reveal from '../ui/Reveal';
import TechBallCanvas from '../ui/TechBallCanvas';

export default function Skills() {
  // Duplicate list to achieve seamless infinite loop
  const marqueeItems = [...technologies, ...technologies];

  return (
    <section id="skills" className="relative py-24 md:py-32 bg-bg overflow-hidden">
      {/* Top Hairline Separator */}
      <div className="section-divider absolute top-0 left-0" />

      {/* Ambient background glow accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-violet/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[300px] bg-cyan/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-container mx-auto px-6 md:px-10 relative z-10">
        <SectionHeader
          eyebrow="TECHNICAL ARSENAL"
          title="Curated skill set engineered for scalability"
          highlightWord="skill set"
          subtitle="Battle-tested tools and frameworks I leverage to design, develop, and maintain high-performance software."
        />

        {/* Grouped Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, idx) => (
            <Reveal key={cat.category} delay={idx * 0.05}>
              <GlassCard className="h-full flex flex-col hover:border-violet/40 transition-colors duration-300">
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-panel-brd">
                  <h3 className="font-display font-bold text-lg text-text flex items-center gap-2">
                    {cat.category}
                  </h3>
                  <span className="text-xs font-mono text-violet font-semibold bg-violet/10 px-2 py-0.5 rounded-md border border-violet/20">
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

        {/* 3D Interactive Technology Stream Showcase (Single-Row Moving Orbit) */}
        <motion.div
          variants={fadeIn('up', 'tween', 0.1, 0.8)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-12"
        >
          {/* Single-Row 3D Continuous Infinite Moving Rail */}
          <div className="tech-marquee-container">
            <div className="tech-marquee-track">
              {marqueeItems.map((technology, index) => (
                <div
                  className="tech-skill-item"
                  key={`${technology.name}-${index}`}
                  style={{
                    boxShadow: `0 8px 24px -10px ${technology.color}33`
                  }}
                >
                  <div className="tech-ball-wrapper">
                    <TechBallCanvas
                      frontIcon={technology.frontIcon}
                      backIcon={technology.backIcon}
                      color={technology.color}
                    />
                  </div>
                  <span className="tech-label" title={technology.name}>
                    {technology.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}


