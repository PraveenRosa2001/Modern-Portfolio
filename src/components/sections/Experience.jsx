import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, Building2, ChevronRight } from 'lucide-react';
import { experiences } from '../../data/experience';
import SectionHeader from '../ui/SectionHeader';
import GlassCard from '../ui/GlassCard';
import TechTag from '../ui/TechTag';
import Reveal from '../ui/Reveal';

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 md:py-32 bg-bg-elev overflow-hidden">
      {/* Top Hairline Separator */}
      <div className="section-divider absolute top-0 left-0" />

      <div className="max-w-container mx-auto px-6 md:px-10 relative z-10">
        <SectionHeader
          eyebrow="CAREER JOURNEY"
          title="Practical industry experience delivering high-impact code"
          highlightWord="industry experience"
          subtitle="Contributing to enterprise systems, optimizing legacy bottlenecks, and building modern web architectures."
        />

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Illuminated Timeline Rail */}
          <div className="absolute left-4 md:left-8 top-6 bottom-6 w-[2px] bg-gradient-to-b from-violet via-cyan to-pink/40" />

          <div className="flex flex-col gap-12">
            {experiences.map((exp, idx) => (
              <Reveal key={exp.company + idx} delay={idx * 0.1}>
                <div className="relative pl-12 md:pl-20">
                  {/* Glowing Node on the rail */}
                  <div className="absolute left-2 md:left-6 top-6 -translate-x-1/2 w-5 h-5 rounded-full bg-bg border-2 border-cyan flex items-center justify-center shadow-[0_0_15px_#22D3EE]">
                    <div className="w-2 h-2 rounded-full bg-violet animate-ping" />
                  </div>

                  <GlassCard spotlightColor="rgba(34, 211, 238, 0.15)" className="p-6 md:p-8">
                    {/* Header info */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-5 mb-6 border-b border-panel-brd">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          {/* <span className="p-1.5 rounded-lg bg-violet/10 border border-violet/30 text-violet">
                            <Briefcase className="w-4 h-4" />
                          </span> */}
                          <h3 className="text-xl md:text-2xl font-display font-bold text-text">
                            {exp.role}
                          </h3>
                        </div>

                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-cyan font-medium">
                          <span className="flex items-center gap-1.5">
                            <Building2 className="w-4 h-4 text-muted" />
                            {exp.company}
                          </span>
                          <span className="text-muted hidden sm:inline">•</span>
                          <span className="text-xs text-muted">
                            {exp.affiliation}
                          </span>
                        </div>
                      </div>

                      {/* Period & Location Badge */}
                      <div className="flex flex-col sm:flex-row md:flex-col items-start md:items-end gap-1.5 shrink-0">
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-pill bg-violet/10 border border-violet/30 text-violet font-mono text-xs font-semibold">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{exp.period}</span>
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs text-muted font-mono">
                          <MapPin className="w-3.5 h-3.5 text-pink" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    {/* Bullet Points */}
                    <div className="space-y-4 mb-8">
                      {exp.highlights.map((h, hIdx) => (
                        <div key={hIdx} className="flex items-start gap-3">
                          <ChevronRight className="w-4 h-4 text-cyan shrink-0 mt-1" />
                          <p className="text-sm md:text-base text-text/90 leading-relaxed text-justify">
                            <strong className="font-semibold text-text font-display ">
                              {h.title}
                            </strong>{' '}
                            - {h.text}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Tech Stack Row */}
                    <div>
                      {/* <div className="text-xs font-mono uppercase tracking-wider text-muted mb-3">
                        Technologies Deployed:
                      </div> */}
                      <div className="flex flex-wrap gap-2">
                        {exp.tech.map((t) => (
                          <TechTag key={t} name={t} size="sm" />
                        ))}
                      </div>
                    </div>
                  </GlassCard>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
