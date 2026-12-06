import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Code2, Cpu, Lightbulb, Wrench } from 'lucide-react';
import Reveal from '@/components/effects/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { useLanguage } from '@/context/language';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const statsRef = useRef<HTMLDivElement>(null);
  const { language } = useLanguage();

  useEffect(() => {
    const elements = statsRef.current?.querySelectorAll('.stat-number');
    if (!elements?.length) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      elements.forEach((element) => {
        element.textContent = element.getAttribute('data-target') ?? '0';
      });
      return;
    }

    const context = gsap.context(() => {
      elements.forEach((element) => {
        const target = Number(element.getAttribute('data-target') ?? 0);
        gsap.fromTo(
          element,
          { innerText: 0 },
          {
            innerText: target,
            duration: 1.8,
            ease: 'power2.out',
            snap: { innerText: 1 },
            scrollTrigger: { trigger: element, start: 'top 88%', once: true },
          }
        );
      });
    }, statsRef);

    return () => context.revert();
  }, []);

  const stats = language === 'zh' ? [
    { number: 16, label: '参与研发机器人', suffix: '款', link: '#projects' },
    { number: 7, label: '国家级奖项', suffix: '项' },
    { number: 300, label: '社区技术影响', suffix: '+' },
    { number: 10, label: '项目工程', suffix: '+', link: 'https://github.com/cmyhj' },
  ] : [
    { number: 16, label: 'Robots Developed', suffix: '+', link: '#projects' },
    { number: 10, label: 'National Awards', suffix: '' },
    { number: 300, label: 'Community Impact', suffix: '+' },
    { number: 10, label: 'Engineering Projects', suffix: '+', link: 'https://github.com/cmyhj' },
  ];

  const highlights = language === 'zh' ? [
    { icon: Cpu, text: '嵌入式系统开发' },
    { icon: Code2, text: 'ROS/ROS2 架构' },
    { icon: Wrench, text: '机械设计仿真' },
    { icon: Lightbulb, text: '创新解决方案' },
  ] : [
    { icon: Cpu, text: 'Embedded Systems' },
    { icon: Code2, text: 'ROS/ROS2 Architecture' },
    { icon: Wrench, text: 'Mechanical Design' },
    { icon: Lightbulb, text: 'Innovative Solutions' },
  ];

  return (
    <section id="about" className="section-space">
      <div className="section-shell">
        <SectionHeading
          eyebrow={language === 'zh' ? 'About / 关于我' : 'About / Profile'}
          title={<>{language === 'zh' ? '在硬件与算法的交界处' : 'At the intersection of'}<br /><span className="text-gradient">{language === 'zh' ? '探索机器人的最优解' : 'hardware and intelligence'}</span></>}
        />

        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <Reveal>
            <div className="space-y-5 text-sm leading-8 text-white/55 sm:text-base">
              <p>
                {language === 'zh'
                  ? '我是南航机器人工程专业的本科生，一个对“如何让机器更智能”充满好奇的探索者。我的兴趣覆盖机械、电控与算法——从设计零件、编写底层驱动，到调试 SLAM 算法，我享受跨学科协作带来的挑战与乐趣。'
                  : 'I am an undergraduate Robotics Engineering student at NUAA, curious about how to make machines smarter. My interests span mechanics, electronics, and algorithms—from designing parts and writing low-level drivers to debugging SLAM.'}
              </p>
              <p>
                {language === 'zh'
                  ? '虽然仍是一名学习者，但我已具备将创意转化为原型的能力：兼具机械设计、电控开发与算法实现的初步全栈视野。我相信，优秀的机器人诞生于反复迭代与开放学习。'
                  : 'Still a learner, I have developed the ability to turn ideas into prototypes with an emerging full-stack perspective across mechanical design, embedded development, and algorithms. I believe great robots emerge through iteration and open learning.'}
              </p>
              <p>
                {language === 'zh'
                  ? '目前，我正积极探索深度学习、3D 重建与 AIGC，希望将这些前沿技术融入机器人感知与决策，让机器更智能地理解世界。'
                  : 'I am currently exploring deep learning, 3D reconstruction, and AIGC, with the goal of bringing these technologies into robotic perception and decision-making.'}
              </p>
            </div>

            <div className="mt-8 grid gap-2 sm:grid-cols-2">
              {highlights.map((item) => (
                <div key={item.text} className="group flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 transition hover:border-emerald-300/20 hover:bg-emerald-300/[0.035]">
                  <item.icon className="h-4 w-4 text-emerald-300/70 transition group-hover:scale-110" />
                  <span className="text-xs text-white/60">{item.text}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <div ref={statsRef} className="grid grid-cols-2 gap-3 sm:gap-4">
            {stats.map((stat, index) => {
              const content = (
                <>
                  <div className="absolute inset-0 bg-cover bg-center opacity-25 grayscale transition duration-700 group-hover:scale-105 group-hover:opacity-35" style={{ backgroundImage: `url(/project-portfolio/bgImages${index + 1}.jpg)` }} />
                  <div className="absolute inset-0 bg-gradient-to-br from-[#08100c]/90 via-[#08100c]/65 to-[#08100c]/25" />
                  <div className="relative flex h-full flex-col justify-between p-5 sm:p-6">
                    <div className="flex items-start justify-between">
                      <span className="font-mono text-[9px] tracking-[0.18em] text-white/25">METRIC_0{index + 1}</span>
                      {stat.link && <ArrowUpRight className="h-4 w-4 text-emerald-300/50 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />}
                    </div>
                    <div className="mt-10">
                      <div className="font-display text-4xl font-semibold tracking-tight text-emerald-200 sm:text-5xl">
                        <span className="stat-number" data-target={stat.number}>0</span>
                        <span className="text-2xl text-emerald-200/50">{stat.suffix}</span>
                      </div>
                      <div className="mt-2 text-xs leading-5 text-white/45">{stat.label}</div>
                    </div>
                  </div>
                </>
              );

              return stat.link ? (
                <a
                  key={stat.label}
                  href={stat.link}
                  target={stat.link.startsWith('http') ? '_blank' : undefined}
                  rel={stat.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="group relative min-h-44 overflow-hidden rounded-2xl border border-white/10 bg-[#0c1511] transition duration-500 hover:-translate-y-1 hover:border-emerald-300/25"
                >
                  {content}
                </a>
              ) : (
                <div key={stat.label} className="group relative min-h-44 overflow-hidden rounded-2xl border border-white/10 bg-[#0c1511] transition duration-500 hover:border-emerald-300/20">
                  {content}
                </div>
              );
            })}
          </div>
        </div>

        <Reveal className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.08] pt-6 font-mono text-[9px] uppercase tracking-[0.16em] text-white/25">
          <span>Mechanical</span><span className="text-emerald-300/40">×</span><span>Electrical</span><span className="text-emerald-300/40">×</span><span>Algorithmic</span><span className="text-emerald-300/40">=</span><span className="text-emerald-200/60">Robotics</span>
        </Reveal>
      </div>
    </section>
  );
};

export default About;
