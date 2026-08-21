import { motion } from 'framer-motion';
import { skillCategories, technologies } from '../../data/skills';
import { textVariant, fadeIn } from '../../lib/motion';
import SectionHeader from '../ui/SectionHeader';
import GlassCard from '../ui/GlassCard';
import TechTag from '../ui/TechTag';
import Reveal from '../ui/Reveal';
import TechBallCanvas from '../ui/TechBallCanvas';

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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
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

        {/* 3D Interactive "Technologies in Motion" Section with Front & Back Icons */}
        <div className="pt-10 border-t border-panel-brd">
          <motion.div
            variants={textVariant()}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="text-center mb-8"
          >
            {/* <p className="text-muted text-xs md:text-sm font-mono tracking-widest uppercase mb-2">
              Hover or drag a skill node to interact with the 3D canvas
            </p> */}
            <h3 className="text-3xl md:text-4xl font-display font-bold text-center gradient-text-static">
              Technologies I Worked With
            </h3>
          </motion.div>

          <motion.div
            variants={fadeIn('up', 'tween', 0.2, 1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="flex flex-row flex-wrap justify-center gap-6 sm:gap-8 mt-10"
          >
            {technologies.map((technology) => (
              <div className="tech-skill-item" key={technology.name}>
                <div className="tech-ball-wrapper">
                  <TechBallCanvas
                    frontIcon={technology.frontIcon}
                    backIcon={technology.backIcon}
                    color={technology.color}
                  />
                </div>
                <span className="tech-label">{technology.name}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
