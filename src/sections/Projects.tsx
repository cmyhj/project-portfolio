import { useCallback, useEffect, useMemo, useState, type CSSProperties, type KeyboardEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Github,
  LayoutGrid,
  List,
  Monitor,
  Play,
  Search,
  X,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import Reveal from '@/components/effects/Reveal';
import SpotlightCard from '@/components/effects/SpotlightCard';
import SectionHeading from '@/components/SectionHeading';
import { useLanguage } from '@/context/language';
import { projects, type Project } from '@/data/projects';

type CategoryId = 'all' | 'course' | 'competition' | 'research' | 'personal';
type ViewMode = 'grid' | 'list';

const categoryIds: Record<string, CategoryId> = {
  课程项目: 'course',
  竞赛项目: 'competition',
  科研项目: 'research',
  个人项目: 'personal',
};

const categories: { id: CategoryId; zh: string; en: string }[] = [
  { id: 'all', zh: '全部', en: 'All' },
  { id: 'course', zh: '课程项目', en: 'Course' },
  { id: 'competition', zh: '竞赛项目', en: 'Competition' },
  { id: 'research', zh: '科研项目', en: 'Research' },
  { id: 'personal', zh: '个人项目', en: 'Personal' },
];

const Projects = () => {
  const { language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedVideoIndex, setSelectedVideoIndex] = useState(0);

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory = selectedCategory === 'all' || categoryIds[project.category] === selectedCategory;
      const matchesSearch =
        !query ||
        [project.title, project.subtitle, project.description, project.descriptionEn, ...project.tags]
          .join(' ')
          .toLowerCase()
          .includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  const openProject = useCallback((project: Project) => {
    setSelectedProject(project);
    setSelectedVideoIndex(0);
  }, []);

  useEffect(() => {
    const handleOpenProject = (event: Event) => {
      const { id } = (event as CustomEvent<{ id: number }>).detail;
      const project = projects.find((item) => item.id === id);
      if (project) openProject(project);
    };

    window.addEventListener('open-project', handleOpenProject);
    return () => window.removeEventListener('open-project', handleOpenProject);
  }, [openProject]);

  const selectedProjectIndex = selectedProject
    ? projects.findIndex((project) => project.id === selectedProject.id)
    : -1;

  const moveProject = (direction: -1 | 1) => {
    if (selectedProjectIndex < 0) return;
    const nextIndex = (selectedProjectIndex + direction + projects.length) % projects.length;
    openProject(projects[nextIndex]);
  };

  const handleCardKeyDown = (event: KeyboardEvent<HTMLDivElement>, project: Project) => {
    if (event.target !== event.currentTarget) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openProject(project);
    }
  };

  const categoryLabel = (category: string) => {
    const id = categoryIds[category];
    return categories.find((item) => item.id === id)?.[language] ?? category;
  };

  return (
    <section id="projects" className="section-space overflow-hidden">
      <div className="section-shell">
        <SectionHeading
          eyebrow={language === 'zh' ? 'Selected Work / 作品集' : 'Selected Work / Portfolio'}
          title={
            <>
              {language === 'zh' ? '把想法变成' : 'Ideas into'}{' '}
              <span className="text-gradient">{language === 'zh' ? '可运行的系统' : 'working systems'}</span>
            </>
          }
          description={
            language === 'zh'
              ? '从机械结构、嵌入式控制到自主导航算法，这里记录了我将跨学科想法落地为真实机器的过程。'
              : 'From mechanical structures and embedded control to autonomous navigation, these projects document how cross-disciplinary ideas become real machines.'
          }
          aside={
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.025] px-5 py-4">
              <span className="font-display text-3xl font-semibold text-emerald-200">{String(filteredProjects.length).padStart(2, '0')}</span>
              <span className="text-xs leading-5 text-white/45">
                {language === 'zh' ? '个精选项目' : 'selected projects'}
                <br />
                {language === 'zh' ? '持续构建中' : 'always building'}
              </span>
            </div>
          }
        />

        <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#0b1310]/70 p-3 backdrop-blur-xl lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" />
            <Input
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder={language === 'zh' ? '搜索项目、技术栈...' : 'Search projects, tech stack...'}
              className="h-10 border-white/10 bg-white/[0.035] pl-10 pr-10 text-sm text-white placeholder:text-white/30 focus:border-emerald-300/40 focus:ring-emerald-300/10"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-white/40 transition hover:bg-white/10 hover:text-white"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="hide-scrollbar flex items-center gap-1.5 overflow-x-auto">
            {categories.map((category) => {
              const count = category.id === 'all' ? projects.length : projects.filter((project) => categoryIds[project.category] === category.id).length;
              const active = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex shrink-0 items-center gap-2 rounded-xl px-3 py-2 text-xs transition-all duration-300 ${
                    active ? 'bg-emerald-300 text-[#07110d]' : 'text-white/50 hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  {language === 'zh' ? category.zh : category.en}
                  <span className={`font-mono text-[9px] ${active ? 'text-[#07110d]/55' : 'text-white/25'}`}>{count}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1 self-end rounded-xl border border-white/10 bg-white/[0.025] p-1 lg:self-auto">
            {([
              ['grid', LayoutGrid],
              ['list', List],
            ] as const).map(([mode, Icon]) => (
              <button
                key={mode}
                type="button"
                onClick={() => setViewMode(mode)}
                aria-label={mode === 'grid' ? 'Grid view' : 'List view'}
                aria-pressed={viewMode === mode}
                className={`flex h-8 w-8 items-center justify-center rounded-lg transition ${
                  viewMode === mode ? 'bg-white/10 text-emerald-200' : 'text-white/35 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4" />
              </button>
            ))}
          </div>
        </div>

        {filteredProjects.length > 0 ? (
          <div className={viewMode === 'grid' ? 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3' : 'flex flex-col gap-4'}>
            {filteredProjects.map((project, index) => (
              <Reveal key={`${viewMode}-${project.id}`} delay={(index % 3) * 70} className="h-full">
                <SpotlightCard
                  role="button"
                  tabIndex={0}
                  aria-label={`${language === 'zh' ? '查看项目' : 'View project'}: ${language === 'zh' ? project.title : project.subtitle}`}
                  onClick={() => openProject(project)}
                  onKeyDown={(event) => handleCardKeyDown(event, project)}
                  style={{ '--card-delay': `${(index % 6) * 55}ms` } as CSSProperties}
                  className={`group animate-card-in cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-white/[0.028] transition-all duration-500 hover:-translate-y-1 hover:border-emerald-300/25 hover:bg-white/[0.045] ${
                    viewMode === 'list' ? 'grid md:grid-cols-[280px_1fr]' : 'flex h-full flex-col'
                  }`}
                >
                  <div className={`relative overflow-hidden ${viewMode === 'list' ? 'h-52 md:h-full md:min-h-56' : 'h-52'}`}>
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#08100c] via-[#08100c]/25 to-transparent" />
                    <div className="absolute left-4 top-4 flex items-center gap-2">
                      <span className="rounded-lg border border-white/10 bg-black/30 px-2.5 py-1 font-mono text-[9px] tracking-wider text-emerald-200 backdrop-blur-md">
                        {categoryLabel(project.category)}
                      </span>
                      <span className="font-mono text-[10px] text-white/50">{project.year}</span>
                    </div>
                    <span className="absolute bottom-3 right-4 font-mono text-[10px] text-white/35">/{String(project.id).padStart(2, '0')}</span>
                    <div className="absolute inset-0 flex items-center justify-center bg-emerald-300/10 opacity-0 transition duration-500 group-hover:opacity-100">
                      <span className="flex h-12 w-12 translate-y-2 items-center justify-center rounded-full bg-emerald-300 text-[#07110d] transition duration-500 group-hover:translate-y-0">
                        <ArrowUpRight className="h-5 w-5" />
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="mb-3 flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="rounded-full bg-emerald-300/[0.07] px-2 py-0.5 font-mono text-[9px] text-emerald-200/75">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="mb-2 text-base font-semibold leading-6 text-white transition-colors group-hover:text-emerald-200">
                      {language === 'zh' ? project.title : project.subtitle}
                    </h3>
                    <p className="mb-5 line-clamp-3 text-sm leading-6 text-white/45">
                      {language === 'zh' ? project.description : project.descriptionEn}
                    </p>
                    <div className="mt-auto flex items-center justify-between border-t border-white/[0.07] pt-4">
                      <span className="text-xs font-medium text-emerald-200/80">
                        {language === 'zh' ? '查看案例' : 'View case study'}
                      </span>
                      <div className="flex items-center gap-1">
                        {project.githubUrl && <Github className="h-3.5 w-3.5 text-white/30" />}
                        {(project.demoUrl || project.videoUrl) && <Play className="h-3.5 w-3.5 text-white/30" />}
                        {(project.demoUrl || project.videoUrl) && <Monitor className="h-3.5 w-3.5 text-white/30" />}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-white/10 bg-white/[0.02] py-20 text-center">
            <Search className="mx-auto mb-4 h-7 w-7 text-white/25" />
            <h3 className="mb-2 text-lg font-medium text-white">{language === 'zh' ? '没有找到匹配的项目' : 'No matching projects'}</h3>
            <p className="mb-6 text-sm text-white/40">{language === 'zh' ? '试试其他关键词或项目分类。' : 'Try another keyword or category.'}</p>
            <button type="button" className="secondary-button" onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}>
              {language === 'zh' ? '重置筛选' : 'Reset filters'}
            </button>
          </div>
        )}
      </div>

      <Dialog
        open={Boolean(selectedProject)}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      >
        <DialogContent className="max-h-[92svh] max-w-6xl overflow-y-auto border-white/10 bg-[#0a110e] p-0 text-white sm:rounded-3xl">
          {selectedProject && (
            <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
              <div className="border-b border-white/10 p-5 lg:border-b-0 lg:border-r lg:p-7">
                <DialogHeader className="mb-5">
                  <div className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-300/70">
                    <span>{categoryLabel(selectedProject.category)}</span><span>/</span><span>{selectedProject.year}</span>
                  </div>
                  <DialogTitle className="text-xl font-semibold leading-8 text-white sm:text-2xl">
                    {language === 'zh' ? selectedProject.title : selectedProject.subtitle}
                  </DialogTitle>
                  <DialogDescription className="text-sm leading-6 text-white/45">
                    {language === 'zh' ? selectedProject.subtitle : selectedProject.title}
                  </DialogDescription>
                </DialogHeader>

                <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-black">
                  {selectedProject.videos?.length ? (
                    <video
                      key={selectedVideoIndex}
                      src={selectedProject.videos[selectedVideoIndex].url}
                      controls
                      autoPlay
                      playsInline
                      loop
                      muted
                      className="h-full w-full object-cover"
                    />
                  ) : selectedProject.videoUrl ? (
                    <video src={selectedProject.videoUrl} controls autoPlay playsInline loop muted className="h-full w-full object-cover" />
                  ) : (
                    <img src={selectedProject.image} alt={selectedProject.title} className="h-full w-full object-cover" />
                  )}
                </div>

                {selectedProject.videos && selectedProject.videos.length > 1 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedProject.videos.map((video, index) => (
                      <button
                        key={video.url}
                        type="button"
                        onClick={() => setSelectedVideoIndex(index)}
                        className={`rounded-lg px-3 py-1.5 text-[11px] transition ${
                          selectedVideoIndex === index ? 'bg-emerald-300 text-[#07110d]' : 'bg-white/[0.06] text-white/55 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        {language === 'zh' ? video.title : video.titleEn}
                      </button>
                    ))}
                  </div>
                )}

                <div className="mt-5 flex items-center justify-between">
                  <button type="button" onClick={() => moveProject(-1)} className="icon-button" aria-label="Previous project">
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <span className="font-mono text-[10px] text-white/30">
                    {String(selectedProjectIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                  </span>
                  <button type="button" onClick={() => moveProject(1)} className="icon-button" aria-label="Next project">
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="p-5 sm:p-7">
                <div className="mb-6 flex flex-wrap gap-1.5">
                  {selectedProject.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-emerald-300/15 bg-emerald-300/[0.06] px-2.5 py-1 font-mono text-[10px] text-emerald-200/80">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="space-y-6">
                  {[
                    [language === 'zh' ? '项目挑战' : 'Challenge', language === 'zh' ? selectedProject.details.challenge : selectedProject.details.challengeEn],
                    [language === 'zh' ? '解决方案' : 'Solution', language === 'zh' ? selectedProject.details.solution : selectedProject.details.solutionEn],
                    [language === 'zh' ? '项目成果' : 'Outcome', language === 'zh' ? selectedProject.details.results : selectedProject.details.resultsEn],
                  ].map(([label, content]) => (
                    <div key={label}>
                      <h3 className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-300">{label}</h3>
                      <p className="text-sm leading-7 text-white/55">{content}</p>
                    </div>
                  ))}

                  <div>
                    <h3 className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-300">
                      {language === 'zh' ? '技术栈' : 'Technology'}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.details.technologies.map((technology) => (
                        <span key={technology} className="rounded-lg bg-white/[0.05] px-2.5 py-1.5 text-xs text-white/65">{technology}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-2 sm:flex-row">
                  {selectedProject.githubUrl && (
                    <a href={selectedProject.githubUrl} target="_blank" rel="noopener noreferrer" className="secondary-button flex-1">
                      <Github className="h-4 w-4 text-emerald-300" /> {language === 'zh' ? '查看代码' : 'View code'}
                    </a>
                  )}
                  {selectedProject.demoUrl && (
                    <a href={selectedProject.demoUrl} target="_blank" rel="noopener noreferrer" className="primary-button flex-1">
                      <ExternalLink className="h-4 w-4" /> {language === 'zh' ? '观看演示' : 'Watch demo'}
                    </a>
                  )}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Projects;
