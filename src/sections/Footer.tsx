import { ArrowUp, Github, Mail } from 'lucide-react';
import { useLanguage } from '@/context/language';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { language } = useLanguage();

  const footerLinks = language === 'zh' ? [
    { label: '首页', href: '#hero' },
    { label: '关于', href: '#about' },
    { label: '项目', href: '#projects' },
    { label: '技能', href: '#skills' },
    { label: '能力', href: '#services' },
    { label: '经历', href: '#experience' },
    { label: '博客', href: '#blog' },
    { label: '论文', href: '#papers' },
    { label: '联系', href: '#contact' },
  ] : [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Services', href: '#services' },
    { label: 'Experience', href: '#experience' },
    { label: 'Blog', href: '#blog' },
    { label: 'Publications', href: '#papers' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] pt-16">
      <div className="pointer-events-none absolute -bottom-32 left-1/2 h-64 w-[42rem] -translate-x-1/2 rounded-full bg-emerald-300/[0.055] blur-[100px]" />
      <div className="section-shell relative">
        <div className="grid gap-10 pb-12 md:grid-cols-[1.2fr_0.8fr_1fr]">
          <div>
            <a href="#hero" className="inline-flex items-center gap-2.5">
              <span className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-300/25 bg-emerald-300/[0.07] font-mono text-[11px] font-bold text-emerald-200">
                ML
                <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-emerald-300" />
              </span>
              <span className="font-display text-lg font-semibold text-white">{language === 'zh' ? '李沐远' : 'Muyuan Li'}</span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/40">
              {language === 'zh'
                ? '机器人工程学习者与实践者。喜欢把机械、电控和算法连接起来，让想法在现实世界中稳定运行。'
                : 'Robotics engineering student and practitioner. I enjoy connecting mechanics, electronics, and algorithms so ideas run reliably in the real world.'}
            </p>
            <div className="mt-5 flex gap-2">
              <a href="https://github.com/cmyhj" target="_blank" rel="noopener noreferrer" className="icon-button" aria-label="GitHub">
                <Github className="h-4 w-4" />
              </a>
              <a href="mailto:autism2484684043@163.com" className="icon-button" aria-label="Email">
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-300/60">{language === 'zh' ? '快速导航' : 'Navigate'}</h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {footerLinks.map((link) => (
                <a key={link.href} href={link.href} className="w-fit text-sm text-white/40 transition hover:translate-x-0.5 hover:text-emerald-200">
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-300/60">{language === 'zh' ? '联系方式' : 'Contact'}</h3>
            <div className="space-y-3 text-sm">
              <a href="mailto:autism2484684043@163.com" className="block w-fit text-white/45 transition hover:text-emerald-200">autism2484684043@163.com</a>
              <a href="tel:+8618965013309" className="block w-fit text-white/45 transition hover:text-emerald-200">+86 189 6501 3309</a>
              <p className="leading-6 text-white/35">{language === 'zh' ? '南京航空航天大学 将军路校区' : 'NUAA, Jiangjun Road Campus, Nanjing'}</p>
            </div>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-300/15 bg-emerald-300/[0.05] px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider text-emerald-200/70">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
              Open to opportunities
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/[0.08] py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[10px] text-white/25">
            © {currentYear} MUYUAN LI <span className="mx-2 text-white/10">/</span> {language === 'zh' ? '保留所有权利' : 'ALL RIGHTS RESERVED'}
          </p>
          <div className="flex items-center gap-5">
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/20">Designed & built with code</span>
            <a href="#hero" className="group flex items-center gap-2 text-xs text-white/40 transition hover:text-emerald-200">
              {language === 'zh' ? '回到顶部' : 'Back to top'}
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 transition group-hover:border-emerald-300/30 group-hover:bg-emerald-300/10">
                <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
