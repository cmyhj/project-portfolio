import { useMemo, useState } from 'react';
import { ArrowUpRight, Clock, FileText } from 'lucide-react';
import Reveal from '@/components/effects/Reveal';
import SpotlightCard from '@/components/effects/SpotlightCard';
import SectionHeading from '@/components/SectionHeading';
import { useLanguage } from '@/context/language';

interface BlogPost {
  title: string;
  titleEn: string;
  excerpt: string;
  excerptEn: string;
  image: string;
  date: string;
  readTime: string;
  readTimeEn: string;
  tags: string[];
  tagsEn: string[];
  link: string;
  topic: 'slam' | 'ros' | 'docs';
}

const blogPosts: BlogPost[] = [
  {
    title: '哨兵环境重装指引',
    titleEn: 'Sentry Environment Setup Guide',
    excerpt: 'RoboMaster 哨兵机器人 Linux 上位机，从零开始搭建完整的 Ubuntu 22.04 运行环境配置。',
    excerptEn: 'A complete Ubuntu 22.04 environment setup guide for the RoboMaster sentry robot Linux host.',
    image: '/project-portfolio/blog1.png',
    date: '2024.12.30',
    readTime: '40 分钟',
    readTimeEn: '40 min',
    tags: ['哨兵', 'SLAM', '环境配置'],
    tagsEn: ['Sentry', 'SLAM', 'Environment'],
    link: 'https://www.notion.so/16c24a7052ae80909490d654ea911af2?v=455b50111f0647c8bb69feead50456fc&source=copy_link',
    topic: 'slam',
  },
  {
    title: 'MoveIt2 更新 URDF',
    titleEn: 'Update URDF in MoveIt2',
    excerpt: '在 MoveIt2 中更新 SolidWorks 导出的机器人模型 URDF，快速恢复运动规划配置。',
    excerptEn: 'Update a SolidWorks-exported robot URDF in MoveIt2 and restore motion planning configuration.',
    image: '/project-portfolio/blog2.png',
    date: '2025.05.05',
    readTime: '5 分钟',
    readTimeEn: '5 min',
    tags: ['SolidWorks', 'MoveIt2', 'URDF'],
    tagsEn: ['SolidWorks', 'MoveIt2', 'URDF'],
    link: 'https://www.notion.so/moveit2-urdf-1cc24a7052ae80e8ae58ff10fbdbb487',
    topic: 'ros',
  },
  {
    title: '25 赛季哨兵组研发文档',
    titleEn: 'Sentry Team R&D Document (2025 Season)',
    excerpt: '南航长空御风战队 25 赛季哨兵组研发文档，汇总导航、决策与电控联调中的关键注意事项。',
    excerptEn: 'R&D notes from the 2025 NAAU Changkong Yufeng sentry team, covering navigation, decision-making, and control integration.',
    image: '/project-portfolio/blog3.jpg',
    date: '2023.12.20',
    readTime: '30 分钟',
    readTimeEn: '30 min',
    tags: ['哨兵', 'RoboMaster', '研发文档'],
    tagsEn: ['Sentry', 'RoboMaster', 'R&D Notes'],
    link: 'https://www.notion.so/25-1c724a7052ae80cab1cef2d2abbf24ba?source=copy_link',
    topic: 'docs',
  },
  {
    title: '视觉组新生讲义',
    titleEn: 'Vision Team Newcomer Handbook',
    excerpt: '第十章初步介绍导航，包括机器人导航基础、SLAM 算法、路径规划等内容。',
    excerptEn: 'Chapter 10 introduces robot navigation fundamentals, SLAM algorithms, and path planning.',
    image: '/project-portfolio/blog4.jpg',
    date: '2025.05.05',
    readTime: '20 分钟',
    readTimeEn: '20 min',
    tags: ['导航', 'SLAM', '哨兵'],
    tagsEn: ['Navigation', 'SLAM', 'Sentry'],
    link: '/project-portfolio/新生讲义导航部分.pdf',
    topic: 'slam',
  },
];

const filters = [
  { id: 'all', zh: '全部', en: 'All' },
  { id: 'slam', zh: '导航与 SLAM', en: 'Navigation & SLAM' },
  { id: 'ros', zh: 'ROS 工具链', en: 'ROS Toolchain' },
  { id: 'docs', zh: '研发文档', en: 'R&D Notes' },
] as const;

const Blog = () => {
  const { language } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]['id']>('all');

  const visiblePosts = useMemo(
    () => blogPosts.filter((post) => activeFilter === 'all' || post.topic === activeFilter),
    [activeFilter]
  );

  return (
    <section id="blog" className="section-space">
      <div className="section-shell">
        <SectionHeading
          eyebrow={language === 'zh' ? 'Field Notes / 技术博客' : 'Field Notes / Blog'}
          title={<>{language === 'zh' ? '记录问题，也记录' : 'Notes on problems'}<br /><span className="text-gradient">{language === 'zh' ? '解决问题的方法' : 'and how I solve them'}</span></>}
          description={
            language === 'zh'
              ? '把调试过程中踩过的坑、团队协作中的经验，整理成可以复用的技术笔记。'
              : 'Debugging lessons, team workflows, and practical notes collected from real robotics projects.'
          }
          aside={
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-white/30">
              <FileText className="h-4 w-4 text-emerald-300/60" />
              {String(visiblePosts.length).padStart(2, '0')} entries
            </div>
          }
        />

        <div className="mb-7 flex flex-wrap gap-2">
          {filters.map((filter) => {
            const active = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                aria-pressed={active}
                className={`rounded-full border px-3.5 py-1.5 text-xs transition-all duration-300 ${
                  active ? 'border-emerald-300/30 bg-emerald-300/10 text-emerald-200' : 'border-white/[0.08] bg-white/[0.02] text-white/40 hover:border-white/15 hover:text-white/70'
                }`}
              >
                {language === 'zh' ? filter.zh : filter.en}
              </button>
            );
          })}
        </div>

        <div key={activeFilter} className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visiblePosts.map((post, index) => (
            <Reveal
              key={post.titleEn}
              delay={index * 70}
              className={index === 0 && visiblePosts.length > 2 ? 'md:col-span-2 lg:col-span-2' : ''}
            >
              <a
                href={post.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group block h-full"
              >
                <SpotlightCard className={`flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025] transition-all duration-500 hover:-translate-y-1 hover:border-emerald-300/25 hover:bg-white/[0.04] ${index === 0 && visiblePosts.length > 2 ? 'md:flex-row' : ''}`}>
                  <div className={`relative overflow-hidden ${index === 0 && visiblePosts.length > 2 ? 'h-56 md:h-auto md:min-h-72 md:w-1/2' : 'h-52'}`}>
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      className="h-full w-full object-cover grayscale-[35%] transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#08100c] via-[#08100c]/20 to-transparent" />
                    <span className="absolute left-4 top-4 rounded-lg border border-white/10 bg-black/30 px-2.5 py-1 font-mono text-[9px] tracking-wider text-white/65 backdrop-blur-md">
                      {post.date}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="mb-4 flex items-center gap-2 text-[11px] text-white/35">
                      <Clock className="h-3.5 w-3.5 text-emerald-300/60" />
                      {language === 'zh' ? post.readTime : post.readTimeEn}
                      <span className="ml-auto font-mono text-[9px] text-white/20">NOTE_0{blogPosts.indexOf(post) + 1}</span>
                    </div>
                    <h3 className="text-lg font-semibold leading-7 text-white transition-colors group-hover:text-emerald-200">
                      {language === 'zh' ? post.title : post.titleEn}
                    </h3>
                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-white/45">
                      {language === 'zh' ? post.excerpt : post.excerptEn}
                    </p>
                    <div className="mt-auto flex items-end justify-between gap-3 pt-6">
                      <div className="flex flex-wrap gap-1.5">
                        {(language === 'zh' ? post.tags : post.tagsEn).map((tag) => (
                          <span key={tag} className="rounded-full bg-white/[0.045] px-2 py-1 font-mono text-[9px] text-white/40">{tag}</span>
                        ))}
                      </div>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-white/45 transition-all duration-300 group-hover:border-emerald-300/40 group-hover:bg-emerald-300 group-hover:text-[#07110d]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </SpotlightCard>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
