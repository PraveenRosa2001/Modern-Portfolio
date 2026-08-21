import { motion } from 'framer-motion';
import {
  Users,
  MessagesSquare,
  Cpu,
  CheckCircle2,
  Code2,
  Sparkles,
  Layers,
  Zap
} from 'lucide-react';
import { profileData } from '../../data/profile';
import SectionHeader from '../ui/SectionHeader';
import GlassCard from '../ui/GlassCard';
import CountUp from '../ui/CountUp';
import Reveal from '../ui/Reveal';

export default function About() {
  const { about } = profileData;

  const strengthIcons = {
    Users: Users,
    MessagesSquare: MessagesSquare,
    Cpu: Cpu,
    CheckCircle2: CheckCircle2
  };

  return (
    <section id="about" className="relative py-24 md:py-32 bg-bg-elev overflow-hidden">
      {/* Top Hairline Separator */}
      <div className="section-divider absolute top-0 left-0" />

      <div className="max-w-container mx-auto px-6 md:px-10 relative z-10">
        <SectionHeader
          eyebrow={about.eyebrow}
          title="Architecting modern systems from schema to screen"
          highlightWord="modern systems"
          subtitle="A passionate full-stack engineer bridging complex business logic and exceptional frontend experiences."
        />

        {/* Top Story & Visual Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          {/* Left Visual Badge Panel */}
          <div className="lg:col-span-5">
            <Reveal>
              <GlassCard className="relative p-8 md:p-1 border-violet/20 bg-gradient-to-br from-panel via-panel to-violet/5">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-violet/10 border border-violet/30 flex items-center justify-center text-violet shadow-[0_0_20px_rgba(124,92,255,0.3)]">
                    <Code2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-text">
                      Full-Stack Philosophy
                    </h3>
                    <p className="text-xs font-mono text-cyan">
                     React Ecosystems & .NET 
                    </p>
                  </div>
                </div>

                <p className="text-text/90 text-sm leading-relaxed mb-6 text-justify">
                  Software isn&apos;t just code - it&apos;s an interconnected ecosystem. I prioritize high-throughput APIs, clean database schemas, and micro-interactions that delight end-users.
                </p>

                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-panel-brd">
                  <div className="flex items-center gap-2 text-xs font-mono text-text">
                    <Zap className="w-4 h-4 text-amber" />
                    <span>30% Faster Queries</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-mono text-text">
                    <Layers className="w-4 h-4 text-cyan" />
                    <span>Scalable REST APIs</span>
                  </div>
                </div>
              </GlassCard>
            </Reveal>
          </div>

          {/* Right Narrative Paragraphs */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {about.paragraphs.map((p, idx) => (
              <Reveal key={idx} delay={idx * 0.15}>
                <p className="text-text/90 text-base md:text-lg leading-relaxed font-normal text-justify">
                  {p}
                </p>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Animated Stat Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-20">
          {about.stats.map((stat, idx) => (
            <Reveal key={idx} delay={idx * 0.1}>
              <div
                style={{
                  '--stat-accent': stat.color
                }}
                className="group relative rounded-card bg-panel border border-panel-brd p-4 text-center transition-all duration-200 hover:-translate-y-1 hover:border-[var(--stat-accent)] hover:shadow-[0_0_30px_rgba(124,92,255,0.15)]"
              >
                <div
                  style={{ color: stat.color }}
                  className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold mb-2"
                >
                  <CountUp end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-xs sm:text-sm font-mono uppercase tracking-wider text-text/90 group-hover:text-text transition-colors">
                  {stat.label}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Four Strength Cards */}
        <div>
          <div className="text-center mb-10">
            <span className="font-mono text-xs text-violet font-semibold tracking-widest uppercase">
              Core Strengths &amp; Execution
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {about.strengths.map((item, idx) => {
              const IconComponent = strengthIcons[item.icon] || Sparkles;

              return (
                <Reveal key={item.title} delay={idx * 0.08}>
                  <GlassCard
                    spotlightColor={`${item.color}20`}
                    className="h-full flex flex-col justify-between"
                  >
                    <div>
                      <div
                        style={{
                          backgroundColor: `${item.color}15`,
                          borderColor: `${item.color}35`,
                          color: item.color
                        }}
                        className="w-12 h-12 rounded-xl border flex items-center justify-center mb-5 shadow-sm"
                      >
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <h4 className="font-display font-bold text-base text-text mb-2">
                        {item.title}
                      </h4>
                      <p className="text-text/90 text-xs md:text-sm leading-relaxed text-justify">
                        {item.description}
                      </p>
                    </div>
                  </GlassCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
