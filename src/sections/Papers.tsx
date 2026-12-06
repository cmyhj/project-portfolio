import { ArrowUpRight, FileText, Github, Globe } from 'lucide-react';
import Reveal from '@/components/effects/Reveal';
import SectionHeading from '@/components/SectionHeading';
import SpotlightCard from '@/components/effects/SpotlightCard';
import { useLanguage } from '@/context/language';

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

const linkIcons = { paper: FileText, code: Github, project: Globe };

const highlightAuthors = (authors: string) =>
  authors.split(',').map((name, index) => (
    <span key={name}>
      {index > 0 && ', '}
      <span className={name.trim() === 'Muyuan Li' ? 'font-medium text-emerald-300' : undefined}>{name.trim()}</span>
    </span>
  ));

const Papers = () => {
  const { language } = useLanguage();

  const openProject = (id: number) => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    window.dispatchEvent(new CustomEvent('open-project', { detail: { id } }));
  };

  return (
    <section id="papers" className="section-space">
      <div className="section-shell">
        <SectionHeading
          eyebrow={language === 'zh' ? 'Research / 研究成果' : 'Research / Publications'}
          title={<>{language === 'zh' ? '把工程实践沉淀为' : 'Turning engineering into'}<br /><span className="text-gradient">{language === 'zh' ? '可分享的知识' : 'shareable knowledge'}</span></>}
          description={
            language === 'zh'
              ? '围绕仿生爬壁与软体机器人开展研究，将机械设计、控制策略与实验验证整理为学术成果。'
              : 'Research on bio-inspired climbing and soft robotics, connecting mechanical design, control strategies, and experimental validation.'
          }
          aside={
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.025] px-5 py-4">
              <span className="font-display text-3xl font-semibold text-emerald-200">{String(papers.length).padStart(2, '0')}</span>
              <span className="text-xs leading-5 text-white/40">{language === 'zh' ? '篇论文成果' : 'publications'}<br />2026</span>
            </div>
          }
        />

        <div className="space-y-4">
          {papers.map((paper, index) => (
            <Reveal key={paper.title} delay={index * 90}>
              <SpotlightCard className="group rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition-all duration-500 hover:border-emerald-300/25 hover:bg-white/[0.04] sm:p-7">
                <div className="flex flex-col gap-5 lg:flex-row lg:items-center">
                  <div className="flex shrink-0 items-center gap-4 lg:w-44 lg:flex-col lg:items-start">
                    <span className="font-mono text-[10px] text-white/20">/{String(index + 1).padStart(2, '0')}</span>
                    <div>
                      <div className="text-xs font-medium text-emerald-300">{paper.venue}</div>
                      <div className="mt-1 font-mono text-[10px] text-white/30">{paper.month ? `${paper.month} ${paper.year}` : paper.year}</div>
                    </div>
                  </div>

                  <div className="min-w-0 flex-1 lg:border-l lg:border-white/[0.08] lg:pl-7">
                    <h3 className="text-base font-semibold leading-7 text-white transition-colors group-hover:text-emerald-200 sm:text-lg">
                      {paper.title}
                    </h3>
                    <p className="mt-3 text-xs leading-6 text-white/40">{highlightAuthors(paper.authors)}</p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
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
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.025] text-white/45 transition-all duration-300 hover:border-emerald-300/40 hover:bg-emerald-300/10 hover:text-emerald-200"
                        >
                          <Icon className="h-4 w-4" />
                        </a>
                      );
                    })}
                    {paper.projectId && (
                      <button
                        type="button"
                        onClick={() => openProject(paper.projectId!)}
                        aria-label={language === 'zh' ? '查看相关项目' : 'View related project'}
                        title={language === 'zh' ? '查看相关项目' : 'View related project'}
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-300 text-[#07110d] transition-transform duration-300 hover:-translate-y-0.5"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Papers;
