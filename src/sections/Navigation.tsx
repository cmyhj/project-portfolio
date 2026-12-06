import { useEffect, useState } from 'react';
import { ArrowUpRight, Globe, Menu, X } from 'lucide-react';
import { useLanguage } from '@/context/language';
import useActiveSection from '@/hooks/use-active-section';

const sectionIds = ['hero', 'about', 'projects', 'skills', 'services', 'experience', 'blog', 'papers', 'contact'];

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const activeSection = useActiveSection(sectionIds);

  const navLinks = [
    { label: t('about'), href: '#about', id: 'about' },
    { label: t('projects'), href: '#projects', id: 'projects' },
    { label: t('skills'), href: '#skills', id: 'skills' },
    { label: t('services'), href: '#services', id: 'services' },
    { label: t('experience'), href: '#experience', id: 'experience' },
    { label: t('blog'), href: '#blog', id: 'blog' },
    { label: t('papers'), href: '#papers', id: 'papers' },
    { label: t('contact'), href: '#contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 32);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMobileMenuOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  const scrollToSection = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  const toggleLanguage = () => setLanguage(language === 'zh' ? 'en' : 'zh');

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <nav
          aria-label="Main navigation"
          className={`mx-auto max-w-7xl rounded-2xl border px-4 transition-all duration-500 sm:px-5 ${
            isScrolled || isMobileMenuOpen
              ? 'border-white/10 bg-[#08100c]/80 shadow-[0_16px_50px_rgba(0,0,0,0.28)] backdrop-blur-2xl'
              : 'border-transparent bg-[#08100c]/25 backdrop-blur-md'
          }`}
        >
          <div className={`flex items-center justify-between transition-all duration-500 ${isScrolled ? 'h-14' : 'h-16'}`}>
            <a
              href="#hero"
              onClick={(event) => {
                event.preventDefault();
                scrollToSection('#hero');
              }}
              className="group flex items-center gap-2.5"
              aria-label="Back to top"
            >
              <span className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-300/25 bg-emerald-300/[0.07] font-mono text-[11px] font-bold text-emerald-200">
                ML
                <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-emerald-300" />
              </span>
              <span className="font-display text-sm font-semibold tracking-tight text-white">
                {language === 'zh' ? '李沐远' : 'Muyuan Li'}
                <span className="ml-1.5 font-mono text-[9px] font-normal tracking-widest text-emerald-300/60">/ ROBOTICS</span>
              </span>
            </a>

            <div className="hidden items-center gap-1 xl:flex">
              {navLinks.map((link) => {
                const active = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(event) => {
                      event.preventDefault();
                      scrollToSection(link.href);
                    }}
                    aria-current={active ? 'page' : undefined}
                    className={`relative rounded-full px-3 py-2 text-xs transition-colors duration-300 ${
                      active ? 'text-emerald-200' : 'text-white/50 hover:text-white'
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute inset-x-3 -bottom-0.5 h-px origin-left bg-emerald-300 transition-transform duration-300 ${
                        active ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </a>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleLanguage}
                className="hidden h-9 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.035] px-3 text-xs text-white/65 transition hover:border-emerald-300/30 hover:text-emerald-200 sm:flex"
                aria-label={language === 'zh' ? 'Switch to English' : '切换到中文'}
              >
                <Globe className="h-3.5 w-3.5 text-emerald-300" />
                {language === 'zh' ? 'EN' : '中文'}
              </button>

              <a
                href="#contact"
                onClick={(event) => {
                  event.preventDefault();
                  scrollToSection('#contact');
                }}
                className="hidden items-center gap-1.5 rounded-full bg-emerald-300 px-4 py-2 text-xs font-semibold text-[#07110d] transition hover:bg-emerald-200 lg:inline-flex"
              >
                {t('startCooperation')}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <button
                type="button"
                onClick={() => setIsMobileMenuOpen((open) => !open)}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.035] text-white xl:hidden"
                aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-menu"
              >
                {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </nav>
      </header>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 bg-[#070d0a]/97 backdrop-blur-2xl transition-all duration-500 xl:hidden ${
          isMobileMenuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!isMobileMenuOpen}
      >
        <div className="flex h-full flex-col justify-center px-6 pb-10 pt-24 sm:px-10">
          <div className="mb-8 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-emerald-300/70">
            <span className="h-px w-8 bg-emerald-300/50" />
            Navigation index
          </div>

          <div className="grid gap-1 sm:grid-cols-2">
            {navLinks.map((link, index) => (
              <a
                key={link.id}
                href={link.href}
                tabIndex={isMobileMenuOpen ? 0 : -1}
                onClick={(event) => {
                  event.preventDefault();
                  scrollToSection(link.href);
                }}
                className="group flex items-center justify-between border-b border-white/[0.07] py-3.5 text-2xl font-medium text-white/75 transition hover:border-emerald-300/30 hover:text-emerald-200 sm:text-3xl"
                style={{
                  transform: isMobileMenuOpen ? 'translateY(0)' : 'translateY(16px)',
                  opacity: isMobileMenuOpen ? 1 : 0,
                  transition: `all 350ms cubic-bezier(0.16, 1, 0.3, 1) ${index * 45}ms`,
                }}
              >
                <span className="flex items-baseline gap-4">
                  <span className="font-mono text-[10px] text-emerald-300/45">{String(index + 1).padStart(2, '0')}</span>
                  {link.label}
                </span>
                <ArrowUpRight className="h-5 w-5 -translate-x-2 text-emerald-300 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
              </a>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              tabIndex={isMobileMenuOpen ? 0 : -1}
              onClick={(event) => {
                event.preventDefault();
                scrollToSection('#contact');
              }}
              className="primary-button"
            >
              {t('startCooperation')}
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <button type="button" onClick={toggleLanguage} className="secondary-button" tabIndex={isMobileMenuOpen ? 0 : -1}>
              <Globe className="h-4 w-4 text-emerald-300" />
              {language === 'zh' ? 'English' : '中文'}
            </button>
          </div>

          <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-5 font-mono text-[9px] uppercase tracking-[0.18em] text-white/30">
            <span>Nanjing · China</span>
            <span className="flex items-center gap-2 text-emerald-300/70">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
              Open to collaborate
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navigation;
