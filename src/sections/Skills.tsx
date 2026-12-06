import { useMemo, useState, type CSSProperties } from 'react';
import {
  BarChart,
  Book,
  Bot,
  Box,
  Calculator,
  Code,
  Cog,
  Cpu,
  Eye,
  FileText,
  Map,
  Navigation,
  Network,
  Terminal,
} from 'lucide-react';
import Reveal from '@/components/effects/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { useLanguage } from '@/context/language';

interface Skill {
  name: string;
  nameEn: string;
  level: number;
  icon: React.ElementType;
  category: string;
  categoryEn: string;
}

const skills: Skill[] = [
  { name: 'C/C++', nameEn: 'C/C++', level: 85, icon: Code, category: '编程语言', categoryEn: 'Programming Languages' },
  { name: 'Python', nameEn: 'Python', level: 75, icon: Code, category: '编程语言', categoryEn: 'Programming Languages' },
  { name: 'HTML', nameEn: 'HTML', level: 70, icon: Code, category: '编程语言', categoryEn: 'Programming Languages' },
  { name: 'Linux', nameEn: 'Linux', level: 85, icon: Terminal, category: '编程语言', categoryEn: 'Programming Languages' },
  { name: 'CMake', nameEn: 'CMake', level: 80, icon: Code, category: '编程语言', categoryEn: 'Programming Languages' },
  { name: 'GDScript', nameEn: 'GDScript', level: 80, icon: Code, category: '编程语言', categoryEn: 'Programming Languages' },
  { name: 'ROS2', nameEn: 'ROS2', level: 90, icon: Network, category: '算法/库', categoryEn: 'Algorithms/Libraries' },
  { name: 'MoveIt2', nameEn: 'MoveIt2', level: 85, icon: Bot, category: '算法/库', categoryEn: 'Algorithms/Libraries' },
  { name: 'Nav2', nameEn: 'Nav2', level: 90, icon: Map, category: 'SLAM', categoryEn: 'SLAM' },
  { name: '路径规划(A*,TEB等)', nameEn: 'Path Planning (A*, TEB, etc.)', level: 90, icon: Navigation, category: 'SLAM', categoryEn: 'SLAM' },
  { name: 'LIO算法', nameEn: 'LIO Algorithm', level: 85, icon: Map, category: 'SLAM', categoryEn: 'SLAM' },
  { name: 'OpenCV', nameEn: 'OpenCV', level: 80, icon: Eye, category: '算法/库', categoryEn: 'Algorithms/Libraries' },
  { name: 'PCL', nameEn: 'PCL', level: 85, icon: Box, category: 'SLAM', categoryEn: 'SLAM' },
  { name: 'STM32', nameEn: 'STM32', level: 90, icon: Cpu, category: '嵌入式', categoryEn: 'Embedded Systems' },
  { name: 'FreeRTOS', nameEn: 'FreeRTOS', level: 85, icon: Cpu, category: '嵌入式', categoryEn: 'Embedded Systems' },
  { name: 'PCB设计', nameEn: 'PCB Design', level: 80, icon: Cpu, category: '嵌入式', categoryEn: 'Embedded Systems' },
  { name: 'OpenMV', nameEn: 'OpenMV', level: 90, icon: Eye, category: '嵌入式', categoryEn: 'Embedded Systems' },
  { name: 'Abaqus', nameEn: 'Abaqus', level: 65, icon: Cog, category: '机械设计', categoryEn: 'Mechanical Design' },
  { name: 'SolidWorks', nameEn: 'SolidWorks', level: 85, icon: Cog, category: '机械设计', categoryEn: 'Mechanical Design' },
  { name: 'AutoCAD', nameEn: 'AutoCAD', level: 80, icon: Cog, category: '机械设计', categoryEn: 'Mechanical Design' },
  { name: 'MATLAB', nameEn: 'MATLAB', level: 70, icon: Calculator, category: '学术', categoryEn: 'Academic' },
  { name: 'LaTeX', nameEn: 'LaTeX', level: 75, icon: FileText, category: '学术', categoryEn: 'Academic' },
  { name: 'Zotero', nameEn: 'Zotero', level: 80, icon: Book, category: '学术', categoryEn: 'Academic' },
  { name: 'Origin', nameEn: 'Origin', level: 75, icon: BarChart, category: '学术', categoryEn: 'Academic' },
];

const categoryMeta = [
  { zh: '编程语言', en: 'Programming Languages', icon: Code, code: 'LANG' },
  { zh: '算法/库', en: 'Algorithms/Libraries', icon: Bot, code: 'ALGO' },
  { zh: 'SLAM', en: 'SLAM', icon: Map, code: 'SLAM' },
  { zh: '嵌入式', en: 'Embedded Systems', icon: Cpu, code: 'EMBD' },
  { zh: '机械设计', en: 'Mechanical Design', icon: Cog, code: 'MECH' },
  { zh: '学术', en: 'Academic', icon: Book, code: 'RSCH' },
];

const Skills = () => {
  const { language } = useLanguage();
  const [activeCategory, setActiveCategory] = useState(0);

  const activeSkills = useMemo(
    () => skills.filter((skill) => (language === 'zh' ? skill.category : skill.categoryEn) === (language === 'zh' ? categoryMeta[activeCategory].zh : categoryMeta[activeCategory].en)),
    [activeCategory, language]
  );

  const average = Math.round(activeSkills.reduce((sum, skill) => sum + skill.level, 0) / activeSkills.length);

  return (
    <section id="skills" className="section-space overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(94,234,212,0.055),transparent_65%)]" />
      <div className="section-shell relative">
        <SectionHeading
          eyebrow={language === 'zh' ? 'Capability Matrix / 技能栈' : 'Capability Matrix / Skills'}
          title={<>{language === 'zh' ? '覆盖机器人开发的' : 'Across the robotics'}<br /><span className="text-gradient">{language === 'zh' ? '完整技术链路' : 'technology stack'}</span></>}
          description={
            language === 'zh'
              ? '不止于单一工具。机械、电控与算法的交叉能力，让我能够从系统视角定位问题并完成闭环实现。'
              : 'Beyond individual tools. Mechanics, electronics, and algorithms intersect here, enabling system-level problem solving and end-to-end implementation.'
          }
          aside={
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.025] px-5 py-4">
                <div className="font-display text-2xl font-semibold text-white">24</div>
                <div className="mt-1 text-[10px] uppercase tracking-wider text-white/35">Capabilities</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.025] px-5 py-4">
                <div className="font-display text-2xl font-semibold text-emerald-200">06</div>
                <div className="mt-1 text-[10px] uppercase tracking-wider text-white/35">Domains</div>
              </div>
            </div>
          }
        />

        <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
          <div className="hide-scrollbar flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
            {categoryMeta.map((category, index) => {
              const Icon = category.icon;
              const active = activeCategory === index;
              const count = skills.filter((skill) => (language === 'zh' ? skill.category : skill.categoryEn) === (language === 'zh' ? category.zh : category.en)).length;
              return (
                <button
                  key={category.code}
                  type="button"
                  onClick={() => setActiveCategory(index)}
                  aria-pressed={active}
                  className={`group flex min-w-[150px] items-center gap-3 rounded-xl border p-3 text-left transition-all duration-300 lg:min-w-0 ${
                    active ? 'border-emerald-300/25 bg-emerald-300/[0.08]' : 'border-white/[0.07] bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.04]'
                  }`}
                >
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition ${active ? 'bg-emerald-300 text-[#07110d]' : 'bg-white/[0.05] text-white/45 group-hover:text-emerald-200'}`}>
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={`block truncate text-xs font-medium ${active ? 'text-white' : 'text-white/55'}`}>{language === 'zh' ? category.zh : category.en}</span>
                    <span className="mt-0.5 block font-mono text-[9px] tracking-wider text-white/25">{category.code} · {count}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#0b1310]/65 p-5 backdrop-blur-xl sm:p-7">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.08] pb-5">
              <div>
                <div className="eyebrow">{categoryMeta[activeCategory].code} / MODULE</div>
                <h3 className="mt-2 text-xl font-semibold text-white">{language === 'zh' ? categoryMeta[activeCategory].zh : categoryMeta[activeCategory].en}</h3>
              </div>
              <div className="text-right">
                <div className="font-display text-3xl font-semibold text-emerald-200">{average}<span className="text-base text-white/30">%</span></div>
                <div className="text-[10px] uppercase tracking-wider text-white/30">Avg. proficiency</div>
              </div>
            </div>

            <div key={`${language}-${activeCategory}`} className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {activeSkills.map((skill, index) => (
                <div
                  key={skill.nameEn}
                  className="animate-card-in"
                  style={{ '--card-delay': `${index * 60}ms`, '--skill-level': `${skill.level}%` } as CSSProperties}
                >
                  <div className="mb-2.5 flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <skill.icon className="h-4 w-4 shrink-0 text-emerald-300/70" />
                      <span className="truncate text-sm text-white/75">{language === 'zh' ? skill.name : skill.nameEn}</span>
                    </div>
                    <span className="font-mono text-[11px] text-emerald-200/80">{skill.level}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
                    <div className="animate-bar-grow h-full rounded-full bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-300 shadow-[0_0_12px_rgba(94,234,212,0.25)]" />
                  </div>
                  <div className="mt-1.5 flex justify-between font-mono text-[8px] uppercase tracking-wider text-white/20">
                    <span>{skill.level >= 85 ? 'Advanced' : skill.level >= 75 ? 'Proficient' : 'Working knowledge'}</span>
                    <span>LV.{String(skill.level).padStart(2, '0')}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <Reveal className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['01', language === 'zh' ? '系统建模' : 'System modeling', 'URDF · CAD · Simulation'],
            ['02', language === 'zh' ? '实时控制' : 'Real-time control', 'STM32 · FreeRTOS · CAN'],
            ['03', language === 'zh' ? '感知规划' : 'Perception & planning', 'ROS2 · SLAM · Nav2'],
            ['04', language === 'zh' ? '快速迭代' : 'Rapid iteration', 'Git · Linux · Debugging'],
          ].map(([index, title, tools]) => (
            <div key={index} className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 transition hover:border-emerald-300/20 hover:bg-emerald-300/[0.035]">
              <span className="font-mono text-[9px] text-emerald-300/50">{index}</span>
              <div className="mt-2 text-sm font-medium text-white/75">{title}</div>
              <div className="mt-1 font-mono text-[9px] text-white/25">{tools}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
};

export default Skills;
