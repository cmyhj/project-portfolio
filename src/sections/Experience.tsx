import { useState } from 'react';
import { ArrowUpRight, Building2, Calendar, MapPin } from 'lucide-react';
import Reveal from '@/components/effects/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { useLanguage } from '@/context/language';

interface ExperienceItem {
  company: string;
  companyEn: string;
  role: string;
  roleEn: string;
  period: string;
  location: string;
  locationEn: string;
  description: string;
  descriptionEn: string;
  achievements: string[];
  achievementsEn: string[];
  image: string;
}

const experiences: ExperienceItem[] = [
  {
    company: '南京航空航天大学',
    companyEn: 'Nanjing University of Aeronautics and Astronautics',
    role: '机器人工程专业本科生',
    roleEn: 'Undergraduate Student in Robotics Engineering',
    period: '2023 — Present',
    location: '南京',
    locationEn: 'Nanjing',
    description: '主修机械、电控与算法，持续参与机器人系统研发。',
    descriptionEn: 'Studying mechanics, electronics, and algorithms while contributing to robotics R&D.',
    achievements: [
      '开发基于 STM32 的电控系统，实现仿生软体尺蠖机器人粘附运动',
      '研发爬壁机器人，实现负角度（80°+）越棱迁移',
      '学业成绩优异，荣获 2024 以及 2025 年度国家奖学金',
    ],
    achievementsEn: [
      'Developed an STM32-based control system for bio-inspired soft inchworm robot adhesion',
      'Built a wall-climbing robot capable of negative-angle (80°+) edge transitions',
      'Awarded the National Scholarship in both 2024 and 2025',
    ],
    image: '/project-portfolio/work1.jpg',
  },
  {
    company: '南航长空御风机器人战队',
    companyEn: 'NAAU Changkong Yufeng Robot Team',
    role: '哨兵组组长',
    roleEn: 'Sentry Group Leader',
    period: '2024 — 2025',
    location: '南京',
    locationEn: 'Nanjing',
    description: '负责哨兵机器人导航、决策与部分电控，带领 7 人技术团队。',
    descriptionEn: 'Led a 7-person team responsible for sentry navigation, decision-making, and parts of the control stack.',
    achievements: [
      '开发基于激光雷达的 SLAM 算法，实现环境地图构建',
      '实现基于 A*/TEB 算法的路径规划，导航成功率达 95%',
      '参与机器人导航系统的硬件选型、集成与调试',
    ],
    achievementsEn: [
      'Developed LiDAR-based SLAM for environment mapping',
      'Implemented A*/TEB path planning with a 95% navigation success rate',
      'Supported hardware selection, integration, and debugging of the navigation system',
    ],
    image: '/project-portfolio/work2.jpg',
  },
];

const Experience = () => {
  const { language } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const active = experiences[activeIndex];

  return (
    <section id="experience" className="section-space">
      <div className="section-shell">
        <SectionHeading
          eyebrow={language === 'zh' ? 'Trajectory / 成长历程' : 'Trajectory / Experience'}
          title={<>{language === 'zh' ? '在真实项目中' : 'Learning through'}<br /><span className="text-gradient">{language === 'zh' ? '持续进阶' : 'real-world work'}</span></>}
          description={
            language === 'zh'
              ? '学术训练与战队研发并行，让我逐渐建立从需求分析、系统设计到落地验证的完整工程视角。'
              : 'Academic training and team-based robotics R&D run in parallel, building an end-to-end engineering perspective from requirements to validation.'
          }
        />

        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="relative">
            <div className="absolute bottom-5 left-5 top-5 hidden w-px bg-white/10 lg:block" />
            <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
              {experiences.map((experience, index) => {
                const selected = activeIndex === index;
                return (
                  <button
                    key={experience.companyEn}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-pressed={selected}
                    className={`relative min-w-[240px] flex-1 rounded-2xl border p-5 text-left transition-all duration-500 lg:min-w-0 ${
                      selected ? 'border-emerald-300/25 bg-emerald-300/[0.065]' : 'border-white/[0.07] bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.035]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className={`font-mono text-[10px] tracking-wider ${selected ? 'text-emerald-300' : 'text-white/25'}`}>{experience.period}</span>
                      {selected && <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_12px_rgba(94,234,212,0.7)]" />}
                    </div>
                    <h3 className={`mt-4 text-sm font-semibold leading-6 ${selected ? 'text-white' : 'text-white/55'}`}>
                      {language === 'zh' ? experience.company : experience.companyEn}
                    </h3>
                    <p className="mt-1 text-xs text-white/35">{language === 'zh' ? experience.role : experience.roleEn}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0b1310]/70">
            <div key={`${language}-${activeIndex}`} className="animate-card-in grid sm:grid-cols-[0.9fr_1.1fr]">
              <div className="relative min-h-64 overflow-hidden sm:min-h-full">
                <img src={active.image} alt={active.company} className="absolute inset-0 h-full w-full object-cover grayscale-[20%] transition duration-700 hover:scale-105 hover:grayscale-0" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08100c] via-[#08100c]/25 to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-[#0b1310]/70" />
                <div className="absolute bottom-4 left-4 rounded-xl border border-white/10 bg-black/30 px-3 py-2 backdrop-blur-md">
                  <div className="font-mono text-[9px] tracking-widest text-white/45">CHAPTER_0{activeIndex + 1}</div>
                  <div className="mt-1 text-xs text-emerald-200">{active.period}</div>
                </div>
              </div>

              <div className="p-6 sm:p-7">
                <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-white/40">
                  <span className="flex items-center gap-1.5 text-emerald-200/80"><Building2 className="h-3.5 w-3.5" />{language === 'zh' ? active.company : active.companyEn}</span>
                  <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" />{language === 'zh' ? active.location : active.locationEn}</span>
                  <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" />{active.period}</span>
                </div>

                <h3 className="mt-5 text-2xl font-semibold leading-tight text-white">{language === 'zh' ? active.role : active.roleEn}</h3>
                <p className="mt-3 text-sm leading-7 text-white/50">{language === 'zh' ? active.description : active.descriptionEn}</p>

                <div className="my-6 h-px bg-white/[0.08]" />
                <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-300/70">Key contributions</div>
                <ul className="space-y-3">
                  {(language === 'zh' ? active.achievements : active.achievementsEn).map((achievement) => (
                    <li key={achievement} className="flex items-start gap-3 text-sm leading-6 text-white/60">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-300" />
                      {achievement}
                    </li>
                  ))}
                </ul>

                <a href="#projects" className="mt-7 inline-flex items-center gap-2 text-xs font-medium text-emerald-200 transition hover:gap-3">
                  {language === 'zh' ? '查看相关项目' : 'Explore related projects'}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <Reveal className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/[0.08] pt-6 font-mono text-[9px] uppercase tracking-[0.16em] text-white/25">
          <span>Robotics Engineering</span><span>Embedded Control</span><span>Autonomous Navigation</span><span>Team Leadership</span>
        </Reveal>
      </div>
    </section>
  );
};

export default Experience;
