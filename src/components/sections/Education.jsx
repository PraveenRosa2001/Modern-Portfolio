import { GraduationCap, Calendar, Award, CheckCircle2 } from 'lucide-react';
import { educationList } from '../../data/education';
import SectionHeader from '../ui/SectionHeader';
import GlassCard from '../ui/GlassCard';
import Reveal from '../ui/Reveal';

export default function Education() {
  return (
    <section id="education" className="relative py-24 md:py-32 bg-bg-elev overflow-hidden">
      {/* Top Hairline Separator */}
      <div className="section-divider absolute top-0 left-0" />

      <div className="max-w-container mx-auto px-6 md:px-10 relative z-10">
        <SectionHeader
          eyebrow="ACADEMIC BACKGROUND"
          title="Rigorous foundation in computer science and engineering"
          highlightWord="foundation"
          subtitle="Combining academic computer science rigor with practical software engineering mastery."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {educationList.map((edu, idx) => (
            <Reveal key={edu.institution} delay={idx * 0.15}>
              <GlassCard
                spotlightColor="rgba(124, 92, 255, 0.15)"
                className="h-full flex flex-col justify-between p-6 md:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-violet/10 border border-violet/30 flex items-center justify-center text-violet shadow-[0_0_20px_rgba(124,92,255,0.2)]">
                      <GraduationCap className="w-6 h-6" />
                    </div>

                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-pill bg-panel border border-panel-brd font-mono text-xs text-muted">
                      <Calendar className="w-3.5 h-3.5 text-cyan" />
                      {edu.period}
                    </div>
                  </div>

                  <h3 className="text-lg md:text-xl font-display font-bold text-text mb-1">
                    {edu.degree}
                  </h3>

                  <div className="flex items-center gap-2 text-sm text-cyan font-medium mb-4">
                    <Award className="w-4 h-4 text-violet" />
                    <span>{edu.institution}</span>
                  </div>

                  <p className="text-text/90 text-xs md:text-sm leading-relaxed mb-6 text-justify">
                    {edu.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-panel-brd space-y-2">
                  {edu.highlights.map((h, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-2 text-xs text-text/80">
                      <CheckCircle2 className="w-3.5 h-3.5 text-lime shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
