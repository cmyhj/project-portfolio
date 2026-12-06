import { useState } from 'react';
import { ArrowUpRight, Bot, Check, Cog, Code, Monitor } from 'lucide-react';
import Reveal from '@/components/effects/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { useLanguage } from '@/context/language';

interface Service {
  icon: React.ElementType;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  features: string[];
  featuresEn: string[];
}

const services: Service[] = [
  {
    icon: Bot,
    title: '机器人系统设计',
    titleEn: 'Robot System Design',
    description: '从概念到原型，构建完整的机器人系统。',
    descriptionEn: 'From concept to prototype, building complete robot systems.',
    features: ['整机方案设计', '机械结构设计', '控制系统集成', '原型制造与验证'],
    featuresEn: ['Overall solution design', 'Mechanical architecture', 'Control system integration', 'Prototype validation'],
  },
  {
    icon: Cog,
    title: '机械设计',
    titleEn: 'Mechanical Design',
    description: '精密机械零部件设计与仿真分析。',
    descriptionEn: 'Precision component design and simulation analysis.',
    features: ['CAD 建模', '运动学分析', '强度校核', '制作装配'],
    featuresEn: ['CAD modeling', 'Kinematics analysis', 'Strength verification', 'Manufacturing & assembly'],
  },
  {
    icon: Monitor,
    title: '嵌入式系统设计',
    titleEn: 'Embedded System Design',
    description: '基于 STM32 等平台的实时控制系统。',
    descriptionEn: 'Real-time control systems based on STM32 and other platforms.',
    features: ['PCB 设计与制作', '实时操作系统集成', '传感器集成', '调试测试'],
    featuresEn: ['PCB design & manufacturing', 'RTOS integration', 'Sensor integration', 'Debugging & testing'],
  },
  {
    icon: Code,
    title: '软件开发',
    titleEn: 'Software Development',
    description: 'ROS2 驱动、算法与机器人应用程序。',
    descriptionEn: 'ROS2 drivers, algorithms, and robot applications.',
    features: ['模块整合', '算法实现', '通信接口设计', '功能集成'],
    featuresEn: ['Module integration', 'Algorithm implementation', 'Communication interfaces', 'Feature integration'],
  },
];

const Services = () => {
  const { language } = useLanguage();
  const [activeService, setActiveService] = useState(0);
  const active = services[activeService];
  const ActiveIcon = active.icon;

  return (
    <section id="services" className="section-space overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(94,234,212,0.06),transparent_38%)]" />
      <div className="section-shell relative">
        <SectionHeading
          align="center"
          eyebrow={language === 'zh' ? 'Capabilities / 能力范围' : 'Capabilities / Services'}
          title={<>{language === 'zh' ? '从一个想法，到一台' : 'From an idea to a'}<br /><span className="text-gradient">{language === 'zh' ? '真正工作的机器' : 'machine that works'}</span></>}
          description={
            language === 'zh'
              ? '我可以独立完成关键模块，也能融入团队协作。选择下方能力，查看具体交付内容。'
              : 'I can own critical modules independently or plug into a team. Select a capability to explore the deliverables.'
          }
        />

        <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="grid gap-3 sm:grid-cols-2">
            {services.map((service, index) => {
              const Icon = service.icon;
              const selected = activeService === index;
              return (
                <button
                  key={service.titleEn}
                  type="button"
                  onClick={() => setActiveService(index)}
                  onMouseEnter={() => setActiveService(index)}
                  onFocus={() => setActiveService(index)}
                  aria-pressed={selected}
                  className={`group relative overflow-hidden rounded-2xl border p-5 text-left transition-all duration-500 sm:p-6 ${
                    selected
                      ? 'border-emerald-300/30 bg-emerald-300/[0.075] shadow-[0_18px_60px_rgba(0,0,0,0.2)]'
                      : 'border-white/[0.08] bg-white/[0.022] hover:border-white/15 hover:bg-white/[0.04]'
                  }`}
                >
                  <div className="mb-8 flex items-start justify-between">
                    <span className={`flex h-12 w-12 items-center justify-center rounded-xl transition duration-500 ${selected ? 'bg-emerald-300 text-[#07110d]' : 'bg-white/[0.05] text-white/45 group-hover:text-emerald-200'}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className={`font-mono text-[10px] ${selected ? 'text-emerald-300' : 'text-white/20'}`}>0{index + 1}</span>
                  </div>
                  <h3 className={`text-base font-semibold transition ${selected ? 'text-white' : 'text-white/70'}`}>
                    {language === 'zh' ? service.title : service.titleEn}
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-white/40">{language === 'zh' ? service.description : service.descriptionEn}</p>
                  <div className={`mt-5 h-px origin-left bg-emerald-300 transition-transform duration-500 ${selected ? 'scale-x-100' : 'scale-x-0'}`} />
                </button>
              );
            })}
          </div>

          <div className="relative min-h-[360px] overflow-hidden rounded-3xl border border-emerald-300/15 bg-[#0b1511]/85 p-6 backdrop-blur-xl sm:p-8">
            <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-emerald-300/[0.08] blur-3xl" />
            <div key={`${language}-${activeService}`} className="animate-card-in relative flex h-full flex-col">
              <div className="flex items-center justify-between">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-300/10 text-emerald-200">
                  <ActiveIcon className="h-6 w-6" />
                </span>
                <span className="font-mono text-[10px] tracking-[0.2em] text-white/25">CAPABILITY_0{activeService + 1}</span>
              </div>

              <h3 className="mt-8 text-2xl font-semibold text-white">{language === 'zh' ? active.title : active.titleEn}</h3>
              <p className="mt-3 text-sm leading-7 text-white/50">{language === 'zh' ? active.description : active.descriptionEn}</p>

              <div className="my-7 h-px bg-white/[0.08]" />
              <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-300/70">Deliverables</div>
              <ul className="space-y-3">
                {(language === 'zh' ? active.features : active.featuresEn).map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm text-white/65">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-300/10 text-emerald-300">
                      <Check className="h-3 w-3" />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-8">
                <a href="#contact" className="primary-button group self-start">
                  {language === 'zh' ? '讨论这个方向' : 'Discuss this capability'}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <Reveal className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] md:grid-cols-4">
          {[
            ['01', language === 'zh' ? '定义问题' : 'Define', 'Requirements & architecture'],
            ['02', language === 'zh' ? '快速原型' : 'Build', 'Mechanical + electrical + code'],
            ['03', language === 'zh' ? '系统联调' : 'Validate', 'Simulation + real-world tests'],
            ['04', language === 'zh' ? '持续迭代' : 'Iterate', 'Measure, debug, improve'],
          ].map(([index, title, subtitle]) => (
            <div key={index} className="group bg-[#0a110e] p-4 transition hover:bg-emerald-300/[0.045] sm:p-5">
              <div className="font-mono text-[9px] text-emerald-300/45">{index}</div>
              <div className="mt-3 text-sm font-medium text-white/70 transition group-hover:text-emerald-200">{title}</div>
              <div className="mt-1 font-mono text-[8px] leading-4 text-white/25">{subtitle}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
};

export default Services;
