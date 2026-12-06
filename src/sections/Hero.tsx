import { useEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ArrowDown, ArrowUpRight, Download, Github, Mail } from 'lucide-react';
import { useLanguage } from '@/context/language';

const Hero = () => {
  const heroRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const { t, language } = useLanguage();
  const [roleIndex, setRoleIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  const roles = useMemo(
    () =>
      language === 'zh'
        ? ['ROS2 自主导航', '嵌入式系统开发', '机器人视觉与 SLAM', '机械电控算法融合']
        : ['ROS2 Autonomous Navigation', 'Embedded Systems', 'Robotics Vision & SLAM', 'Mechanics × Code × Intelligence'],
    [language]
  );

  const [displayedRole, setDisplayedRole] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? roles[0]
      : ''
  );

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      const timeout = window.setTimeout(() => setDisplayedRole(roles[0]), 0);
      return () => window.clearTimeout(timeout);
    }

    const currentRole = roles[roleIndex % roles.length];
    let delay = 70;

    if (!deleting && displayedRole === currentRole) {
      delay = 1700;
    } else if (deleting && displayedRole === '') {
      delay = 220;
    } else if (deleting) {
      delay = 32;
    }

    const timeout = window.setTimeout(() => {
      if (!deleting && displayedRole === currentRole) {
        setDeleting(true);
      } else if (deleting && displayedRole === '') {
        setDeleting(false);
        setRoleIndex((index) => index + 1);
      } else {
        setDisplayedRole(currentRole.slice(0, displayedRole.length + (deleting ? -1 : 1)));
      }
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [deleting, displayedRole, roleIndex, roles]);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const context = gsap.context(() => {
      const items = contentRef.current?.querySelectorAll('[data-hero-item]');
      gsap.fromTo(
        items ?? [],
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.11,
          ease: 'expo.out',
          delay: 0.15,
        }
      );

      gsap.fromTo(
        visualRef.current,
        { opacity: 0, y: 36, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.2,
          ease: 'expo.out',
          delay: 0.3,
        }
      );
    }, heroRef);

    return () => context.revert();
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const handlePointerMove = (event: PointerEvent) => {
      if (!portraitRef.current || event.pointerType === 'touch') return;
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;
      gsap.to(portraitRef.current, {
        rotateY: x * 7,
        rotateX: -y * 7,
        duration: 0.7,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };

    const resetPortrait = () => {
      gsap.to(portraitRef.current, {
        rotateY: 0,
        rotateX: 0,
        duration: 0.9,
        ease: 'elastic.out(1, 0.6)',
        overwrite: 'auto',
      });
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', resetPortrait);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', resetPortrait);
    };
  }, []);

  const socialLinks = [
    { icon: Github, href: 'https://github.com/cmyhj', label: 'GitHub' },
    { icon: Mail, href: 'mailto:autism2484684043@163.com', label: t('email') },
  ];

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-32 sm:pt-36 lg:pb-20 lg:pt-40"
    >
      <div className="pointer-events-none absolute left-[8%] top-24 h-72 w-72 rounded-full bg-emerald-300/[0.06] blur-[100px]" />
      <div className="pointer-events-none absolute bottom-0 right-[4%] h-80 w-80 rounded-full bg-teal-300/[0.05] blur-[110px]" />

      <div className="section-shell">
        <div className="grid items-center gap-14 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12 xl:gap-20">
          <div ref={contentRef} className="relative z-10">
            <div data-hero-item className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-emerald-300/15 bg-emerald-300/[0.055] px-3.5 py-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-300" />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-200/90">
                {language === 'zh' ? '开放合作与实习机会' : 'Available for opportunities'}
              </span>
            </div>

            <p data-hero-item className="mb-4 font-mono text-xs uppercase tracking-[0.32em] text-white/40">
              {t('name')} <span className="mx-2 text-emerald-300/60">/</span> Robotics Engineer
            </p>

            <h1 data-hero-item className="max-w-4xl text-[clamp(2.35rem,8vw,6.4rem)] font-semibold leading-[0.98] tracking-[-0.055em] text-white">
              <span className="block">{t('title1')}</span>
              <span className="text-gradient mt-2 block">{t('title2')}</span>
            </h1>

            <div data-hero-item className="mt-7 flex min-h-8 items-center gap-3 font-mono text-sm text-emerald-200/90 sm:text-base">
              <span className="text-emerald-300/50">›</span>
              <span>{displayedRole}</span>
              <span className="ml-0.5 inline-block h-4 w-1.5 animate-pulse bg-emerald-300" aria-hidden="true" />
            </div>

            <p data-hero-item className="mt-6 max-w-xl text-sm leading-7 text-white/55 sm:text-base sm:leading-8">
              {t('subtitle')}
            </p>

            <div data-hero-item className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#projects" className="primary-button group">
                {language === 'zh' ? '探索项目' : 'Explore projects'}
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a
                href="/project-portfolio/个人简历_李沐远_18965013309_南航.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="secondary-button"
              >
                <Download className="h-4 w-4 text-emerald-300" />
                {language === 'zh' ? '下载简历' : 'Download resume'}
              </a>
              <div className="ml-1 flex items-center gap-2">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    className="icon-button"
                  >
                    <link.icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            <div data-hero-item className="mt-12 grid max-w-lg grid-cols-3 divide-x divide-white/10 border-t border-white/10 pt-6">
              {[
                ['16+', language === 'zh' ? '机器人项目' : 'Robot projects'],
                ['07', language === 'zh' ? '国家级奖项' : 'National awards'],
                ['300+', language === 'zh' ? '社区影响力' : 'Community impact'],
              ].map(([value, label]) => (
                <div key={label} className="px-4 first:pl-0">
                  <div className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">{value}</div>
                  <div className="mt-1 text-[11px] leading-5 text-white/40 sm:text-xs">{label}</div>
                </div>
              ))}
            </div>
          </div>

          <div ref={visualRef} className="relative mx-auto w-full max-w-[430px] lg:mx-0 lg:ml-auto">
            <div className="absolute -inset-8 rounded-full bg-emerald-300/[0.07] blur-3xl" />
            <div className="relative" style={{ perspective: 1200 }}>
              <div
                ref={portraitRef}
                className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 bg-[#0d1511] shadow-[0_30px_100px_rgba(0,0,0,0.45)] transition-transform duration-300 will-change-transform"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <img
                  src="/project-portfolio/portrait.png"
                  alt={t('name')}
                  className="h-full w-full object-cover grayscale-[15%] transition duration-700 hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07100c] via-transparent to-[#07100c]/25" />
                <div className="absolute inset-0 bg-[linear-gradient(rgba(124,247,196,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(124,247,196,0.05)_1px,transparent_1px)] bg-[size:44px_44px] opacity-40" />
                <div className="animate-scan absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-transparent via-emerald-200/10 to-transparent" />

                <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/10 bg-black/25 px-3 py-1.5 backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                  <span className="font-mono text-[9px] tracking-[0.2em] text-white/70">VISUAL_ID // 001</span>
                </div>

                <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/10 bg-[#08110d]/75 p-4 backdrop-blur-xl">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-mono text-[9px] tracking-[0.2em] text-white/45">SYSTEM_STATUS</span>
                    <span className="font-mono text-[9px] text-emerald-300">ALL NOMINAL</span>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      ['NAV', '98%'],
                      ['CTRL', '95%'],
                      ['VISION', '92%'],
                    ].map(([label, value]) => (
                      <div key={label}>
                        <div className="mb-1.5 flex justify-between font-mono text-[8px] text-white/40">
                          <span>{label}</span><span>{value}</span>
                        </div>
                        <div className="h-1 overflow-hidden rounded-full bg-white/10">
                          <div className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-300" style={{ width: value }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="absolute -right-3 top-20 hidden rounded-xl border border-white/10 bg-[#0b1410]/85 px-3 py-2.5 backdrop-blur-xl sm:block animate-float">
                <div className="font-mono text-[9px] tracking-widest text-white/40">MODE</div>
                <div className="mt-1 text-xs font-medium text-emerald-200">AUTONOMOUS</div>
              </div>

              <div className="absolute -left-4 bottom-28 rounded-xl border border-white/10 bg-[#0b1410]/85 px-4 py-3 backdrop-blur-xl animate-float" style={{ animationDelay: '0.8s' }}>
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-300/10">
                    <ArrowUpRight className="h-4 w-4 text-emerald-300" />
                  </div>
                  <div>
                    <div className="font-display text-lg font-semibold leading-none text-white">20+</div>
                    <div className="mt-1 text-[10px] text-white/45">{t('experienceCount')}</div>
                  </div>
                </div>
              </div>

              <span className="absolute -left-2 top-1/2 hidden -translate-y-1/2 -rotate-90 font-mono text-[9px] tracking-[0.35em] text-white/25 lg:block">
                HARDWARE · SOFTWARE · INTELLIGENCE
              </span>
            </div>
          </div>
        </div>

        <a href="#about" className="mt-14 hidden items-center gap-3 text-[10px] uppercase tracking-[0.25em] text-white/35 transition hover:text-emerald-200 lg:flex">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10">
            <ArrowDown className="h-3.5 w-3.5" />
          </span>
          {language === 'zh' ? '向下探索' : 'Scroll to explore'}
        </a>
      </div>
    </section>
  );
};

export default Hero;
