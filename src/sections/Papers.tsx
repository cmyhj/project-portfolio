import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FileText, Github, Globe, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

interface PaperLink {
  label: string;
  href: string;
  icon: 'paper' | 'code' | 'project';
}

interface Paper {
  title: string;
  authors: string;
  venue: string;
  year: string;
  month?: string;
  projectId?: number;
  links: PaperLink[];
}

// TODO: 添加更多论文时按 Paper 接口补充条目
const papers: Paper[] = [
  {
    title: 'Controllable External Transition of a Gecko-Inspired Wheel-Legged Robot on Complex Surfaces',
    authors: 'Muyuan Li, Qian Zhang, Hongze Wang, Zhiwei Yu',
    venue: 'IEEE/ASME TMECH',
    year: '2026',
    projectId: 2,
    links: [
      { label: 'Paper', href: 'https://ieeexplore.ieee.org/document/11661577', icon: 'paper' },
      { label: 'Project', href: 'https://github.com/cmyhj/ClimBot', icon: 'project' },
    ],
  },
  {
    title: 'Key technologies of bionic inchworm robots: a survey',
    authors: 'Zhiwei Yu, Shuoyan Ma, Qian Zhang, Zhiyuan Liu, Yixing Shi, Muyuan Li, Zhengxin Yu',
    venue: 'Intelligence & Robotics',
    year: '2026',
    month: 'Feb',
    projectId: 13,
    links: [
      { label: 'Paper', href: 'https://doi.org/10.20517/ir.2026.03', icon: 'paper' },
      { label: 'Project', href: 'https://github.com/Rango8848/Inchworm', icon: 'project' },
    ],
  },
];

const linkIcons = {
  paper: FileText,
  code: Github,
  project: Globe,
};

const highlightAuthors = (authors: string) => {
  return authors.split(',').map((name, i) => (
    <span key={i}>
      {i > 0 && ', '}
      <span className={name.trim() === 'Muyuan Li' ? 'text-[#00a67d]' : undefined}>
        {name.trim()}
      </span>
    </span>
  ));
};

const Papers = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const rowsRef = useRef<HTMLDivElement>(null);
  const { language } = useLanguage();

  const openProject = (id: number) => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    window.dispatchEvent(new CustomEvent('open-project', { detail: { id } }));
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const rows = rowsRef.current?.querySelectorAll('.paper-row');

      rows?.forEach((row, index) => {
        gsap.fromTo(
          row,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
            delay: index * 0.1,
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full py-24 lg:py-32" id="papers">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-0.5 bg-[#00a67d]" />
              <span className="text-[#00a67d] text-sm uppercase tracking-widest font-medium">
                {language === 'zh' ? '论文' : 'Publications'}
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              {language === 'zh' ? '研究' : 'Research '}
              <span className="text-gradient">{language === 'zh' ? '成果' : 'Work'}</span>
            </h2>
          </div>
        </div>

        {/* Paper list */}
        <div ref={rowsRef} className="flex flex-col gap-6">
          {papers.map((paper, index) => (
            <div
              key={index}
              className="paper-row group glass-card rounded-2xl p-6 lg:p-8
                         hover:bg-[#00a67d]/5 transition-all duration-500"
            >
              <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                {/* Index + venue */}
                <div className="flex lg:flex-col lg:items-start lg:gap-1.5 lg:w-40 shrink-0">
                  <span className="text-white/30 text-sm font-bold">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="lg:mt-1 flex flex-col lg:items-start gap-0.5 min-w-0">
                    <span className="text-xs text-[#00a67d] font-medium leading-snug">
                      {paper.venue}
                    </span>
                    <span className="text-xs text-white/50">
                      {paper.month ? `${paper.month} ${paper.year}` : paper.year}
                    </span>
                  </div>
                </div>

                {/* Title + authors */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg lg:text-xl font-bold text-white mb-2
                                 group-hover:text-[#00a67d] transition-colors">
                    {paper.title}
                  </h3>
                  <p className="text-sm text-white/60">
                    {highlightAuthors(paper.authors)}
                  </p>
                </div>

                {/* Link icons */}
                <div className="flex items-center gap-3 shrink-0">
                  {paper.links.map((link) => {
                    const Icon = linkIcons[link.icon];
                    return (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={link.label}
                        title={link.label}
                        className="w-10 h-10 rounded-full bg-white/5 border border-white/10
                                   flex items-center justify-center text-white/60
                                   hover:bg-[#00a67d] hover:text-white hover:border-[#00a67d]
                                   transition-all duration-300"
                      >
                        <Icon className="w-4 h-4" />
                      </a>
                    );
                  })}
                  {paper.projectId && (
                    <button
                      onClick={() => openProject(paper.projectId!)}
                      aria-label={language === 'zh' ? '查看项目详情' : 'View project details'}
                      title={language === 'zh' ? '查看项目详情' : 'View project details'}
                      className="flex w-10 h-10 rounded-full items-center justify-center
                                  bg-[#00a67d] lg:bg-[#00a67d]/0
                                  lg:opacity-0 lg:group-hover:opacity-100
                                  lg:translate-x-2 lg:group-hover:translate-x-0
                                  transition-all duration-300"
                    >
                      <ArrowUpRight className="w-5 h-5 text-white" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Papers;
