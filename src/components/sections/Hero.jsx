import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  MessageCircle,
  Eye,
  Terminal,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { profileData } from "../../data/profile";
import { socialLinks } from "../../data/socials";
import { SOCIAL_MAP, getTechInfo } from "../../lib/colors";
import { useTypewriter } from "../../hooks/useTypewriter";
import Button from "../ui/Button";
import StatusChip from "../ui/StatusChip";
import TechTag from "../ui/TechTag";

export default function Hero() {
  const [imgError, setImgError] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const currentRole = useTypewriter(profileData.roles);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setHasScrolled(true);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const floatingBadges = [
    { name: "React.js", position: "-top-3 -left-4 md:-left-8", delay: 0 },
    { name: "C#", position: "top-1/4 -right-3 md:-right-8", delay: 1 },
    { name: "ASP.NET", position: "bottom-12 -left-4 md:-left-8", delay: 2 },
    { name: "MySQL", position: "-bottom-3 -right-2 md:-right-6", delay: 3 },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-bg"
    >
      {/* Background Dot Grid */}
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none opacity-60" />

      {/* Atmospheric Drifting Ambient Glow Blobs */}
      <div
        className="animate-blob-1 absolute -top-24 -left-24 w-80 h-80 md:w-[500px] md:h-[500px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(124, 92, 255, 0.35) 0%, rgba(124, 92, 255, 0) 70%)",
          filter: "blur(80px)",
        }}
      />
      <div
        className="animate-blob-2 absolute top-1/2 -right-24 w-80 h-80 md:w-[520px] md:h-[520px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(34, 211, 238, 0.30) 0%, rgba(34, 211, 238, 0) 70%)",
          filter: "blur(80px)",
        }}
      />

      <div className="max-w-container mx-auto px-6 md:px-10 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Text and CTAs */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* Eyebrow and Status */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-6">
              {/* <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-pill bg-violet/10 border border-violet/20 text-violet font-mono text-xs font-semibold tracking-wider uppercase">
                <Terminal className="w-3.5 h-3.5 text-cyan" />
                <span>{profileData.eyebrow}</span>
              </div> */}
              <StatusChip status={profileData.status} variant="live" />
            </div>

            {/* Main Greeting & Name */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-display font-extrabold tracking-tight text-text leading-[1.1] mb-4">
              {profileData.tagline}{" "}
              <span className="text-gradient-brand drop-shadow-sm">
                {profileData.name}
              </span>
            </h1>

            {/* Dynamic Typing Role Line */}
            <div className="h-10 md:h-12 flex items-center justify-center lg:justify-start mb-6">
              <span className="font-mono text-lg sm:text-xl md:text-2xl font-semibold text-text/90">
                &gt; {currentRole}
                <span className="inline-block w-2.5 h-5 ml-1 bg-cyan animate-pulse align-middle" />
              </span>
            </div>

            {/* Description */}
            <p className="text-text text-base md:text-lg leading-relaxed max-w-xl mb-8">
              {profileData.description}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-10 w-full sm:w-auto">
              <Button
                variant="primary"
                size="lg"
                href="#projects"
                icon={Eye}
                iconPosition="left"
              >
                View My Work
              </Button>

              <Button
                variant="amber"
                size="lg"
                href="#contact"
                icon={MessageCircle}
                iconPosition="left"
              >
                Get in Touch
              </Button>
            </div>

            {/* Brand-Coloured Social Row */}
            <div className="flex items-center gap-3 pt-4 border-t border-panel-brd w-full justify-center lg:justify-start">
              <span className="text-xs font-mono text-muted uppercase tracking-wider mr-2">
                Connect:
              </span>
              {socialLinks.map((social) => {
                const info = SOCIAL_MAP[social.name] || {};
                const Icon = info.icon;
                const color = social.color || info.color || "#7C5CFF";

                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    style={{
                      "--social-hover": color,
                    }}
                    className="group relative p-2.5 rounded-btn bg-panel border border-panel-brd text-muted transition-all duration-200 hover:-translate-y-1 hover:border-[var(--social-hover)] hover:text-[var(--social-hover)] hover:shadow-[0_0_20px_rgba(124,92,255,0.25)] focus-visible:outline-cyan"
                  >
                    {Icon && <Icon className="w-4 h-4" />}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right Column: Profile Ring with Floating Badges */}
          <div className="lg:col-span-5 flex justify-center items-center order-first lg:order-last">
            <div className="relative w-72 h-72 sm:w-96 sm:h-96 md:w-[28rem] md:h-[28rem] lg:w-[32rem] lg:h-[32rem]">
              {/* Outer Glow / Gradient Ring */}
              <div
                className="
        absolute inset-0
        rounded-full
        p-[5px]
        bg-gradient-to-tr from-violet via-cyan to-pink
        animate-spin-slow
        opacity-90
        shadow-[0_0_70px_rgba(124,92,255,0.45)]
      "
              />

              {/* Inner Circle */}
              <div
                className="
        absolute inset-[5px]
        rounded-full
        overflow-hidden
        bg-bg-elev
        border-2 border-panel-brd
        flex items-center justify-center
        p-3
      "
              >
                {!imgError ? (
                  <img
                    src={profileData.profileImage}
                    alt={profileData.name}
                    onError={() => setImgError(true)}
                    className="
            w-full
            h-full
            object-cover
            rounded-full
            transition-transform
            duration-500
            hover:scale-105
          "
                  />
                ) : (
                  <div
                    className="
            w-full
            h-full
            rounded-full
            bg-gradient-to-br
            from-violet/20
            via-bg-elev
            to-cyan/20
            flex
            flex-col
            items-center
            justify-center
            p-6
            text-center
          "
                  >
                    <div className="w-20 h-20 rounded-2xl bg-panel border border-panel-brd flex items-center justify-center mb-3 shadow-[0_0_30px_rgba(124,92,255,0.3)]">
                      <Sparkles className="w-10 h-10 text-cyan animate-pulse" />
                    </div>

                    <span className="font-display font-bold text-xl text-gradient-brand">
                      Praveen Dilshan
                    </span>

                    <span className="text-xs font-mono text-muted mt-1 uppercase tracking-widest">
                      Full-Stack Dev
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Cue indicator */}
        <motion.div
          animate={{ opacity: hasScrolled ? 0 : 1, y: hasScrolled ? 20 : 0 }}
          transition={{ duration: 0.4 }}
          className="absolute bottom-[-100px] left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 pointer-events-none text-muted"
        >
          <span className="text-[11px] font-mono uppercase tracking-widest text-muted/80">
            Scroll to explore
          </span>
          <div className="w-5 h-8 rounded-full border border-panel-brd flex items-start justify-center p-1">
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{
                repeat: Infinity,
                duration: 1.5,
                ease: "easeInOut",
              }}
              className="w-1 h-1.5 rounded-full bg-cyan"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
