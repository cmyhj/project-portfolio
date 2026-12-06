import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Github, Mail, MapPin, MessageCircle, MessageSquare, Phone, Send } from 'lucide-react';
import { toast } from 'sonner';
import Reveal from '@/components/effects/Reveal';
import SpotlightCard from '@/components/effects/SpotlightCard';
import { useLanguage } from '@/context/language';

const Contact = () => {
  const { language } = useLanguage();
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const copyText = async (text: string, field: string, label: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        textarea.remove();
      }
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1800);
      toast.success(language === 'zh' ? '已复制到剪贴板' : 'Copied to clipboard', { description: label });
    } catch {
      toast.error(language === 'zh' ? '复制失败，请手动复制' : 'Copy failed', {
        description: language === 'zh' ? '请手动选择并复制内容。' : 'Please select and copy the content manually.',
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(`[Portfolio] ${formData.name || 'New inquiry'}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`);
    window.location.href = `mailto:autism2484684043@163.com?subject=${subject}&body=${body}`;
    toast.success(language === 'zh' ? '正在打开邮件客户端' : 'Opening your email client', {
      description: language === 'zh' ? '请在邮件客户端中确认并发送。' : 'Please review and send the message in your email client.',
    });
  };

  const contactInfo = [
    { icon: Mail, field: 'email', label: language === 'zh' ? '邮箱' : 'Email', value: 'autism2484684043@163.com', href: 'mailto:autism2484684043@163.com' },
    { icon: Phone, field: 'phone', label: language === 'zh' ? '电话' : 'Phone', value: '+86 189 6501 3309', href: 'tel:+8618965013309' },
    { icon: MapPin, field: 'address', label: language === 'zh' ? '地址' : 'Location', value: language === 'zh' ? '南京航空航天大学' : 'Nanjing University of Aeronautics and Astronautics', href: undefined },
  ];

  const contactApps = [
    { icon: MessageCircle, value: '2484684043', label: 'QQ' },
    { icon: MessageSquare, value: 'andy18965013309', label: language === 'zh' ? '微信' : 'WeChat' },
  ];

  return (
    <section id="contact" className="section-space overflow-hidden pb-12">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[420px] bg-[radial-gradient(ellipse_at_bottom,rgba(94,234,212,0.08),transparent_65%)]" />
      <div className="section-shell relative">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-emerald-300/70" />
              <span className="eyebrow">{language === 'zh' ? 'Let’s Connect / 联系方式' : 'Let’s Connect / Contact'}</span>
            </div>
            <h2 className="text-4xl font-semibold leading-[1.08] tracking-[-0.04em] text-white sm:text-5xl">
              {language === 'zh' ? '有一个想法？' : 'Have an idea?'}<br />
              <span className="text-gradient">{language === 'zh' ? '一起让它跑起来。' : 'Let’s make it move.'}</span>
            </h2>
            <p className="mt-6 max-w-lg text-sm leading-7 text-white/50 sm:text-base">
              {language === 'zh'
                ? '无论是机器人项目咨询、技术合作、实习机会，还是想交流一个有趣的想法，都欢迎与我联系。'
                : 'Whether it is a robotics project, technical collaboration, internship opportunity, or simply an interesting idea, I would love to hear from you.'}
            </p>

            <div className="mt-9 space-y-2">
              {contactInfo.map((info) => (
                <div key={info.field} className="group flex items-center gap-3 rounded-xl border border-transparent p-2 transition hover:border-white/[0.07] hover:bg-white/[0.025]">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-300/[0.07] text-emerald-300 transition group-hover:bg-emerald-300/[0.12]">
                    <info.icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-[10px] uppercase tracking-wider text-white/30">{info.label}</div>
                    {info.href ? (
                      <a href={info.href} className="block truncate text-sm text-white/70 transition hover:text-emerald-200">{info.value}</a>
                    ) : (
                      <div className="truncate text-sm text-white/70">{info.value}</div>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(info.value, info.field, info.label)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-white/25 transition hover:bg-white/[0.06] hover:text-emerald-200"
                    aria-label={`${language === 'zh' ? '复制' : 'Copy'} ${info.label}`}
                  >
                    {copiedField === info.field ? <Check className="h-3.5 w-3.5 text-emerald-300" /> : <Copy className="h-3.5 w-3.5" />}
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href="https://github.com/cmyhj" target="_blank" rel="noopener noreferrer" className="icon-button" aria-label="GitHub">
                <Github className="h-4 w-4" />
              </a>
              {contactApps.map((app) => (
                <button
                  key={app.label}
                  type="button"
                  onClick={() => copyText(app.value, app.label, app.label)}
                  className="icon-button"
                  aria-label={`${language === 'zh' ? '复制' : 'Copy'} ${app.label}`}
                  title={`${language === 'zh' ? '点击复制' : 'Click to copy'} ${app.label}`}
                >
                  {copiedField === app.label ? <Check className="h-4 w-4 text-emerald-300" /> : <app.icon className="h-4 w-4" />}
                </button>
              ))}
              <span className="ml-2 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-emerald-300/60">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                Usually replies within 24h
              </span>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <SpotlightCard className="rounded-3xl border border-white/10 bg-[#0b1410]/75 p-5 backdrop-blur-xl sm:p-7">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <div className="eyebrow">Message Composer</div>
                  <h3 className="mt-2 text-lg font-semibold text-white">{language === 'zh' ? '写一封邮件' : 'Compose an email'}</h3>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-300/10 text-emerald-300">
                  <Send className="h-4 w-4" />
                </span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-xs text-white/45">{language === 'zh' ? '您的姓名' : 'Your name'}</span>
                    <input
                      required
                      value={formData.name}
                      onChange={(event) => setFormData((data) => ({ ...data, name: event.target.value }))}
                      placeholder={language === 'zh' ? '怎么称呼您？' : 'What should I call you?'}
                      className="h-11 w-full rounded-xl border border-white/10 bg-white/[0.035] px-3.5 text-sm text-white outline-none transition placeholder:text-white/20 focus:border-emerald-300/40 focus:bg-white/[0.05]"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-xs text-white/45">{language === 'zh' ? '您的邮箱' : 'Your email'}</span>
                    <input
                      required
                      type="email"
                      value={formData.email}
                      onChange={(event) => setFormData((data) => ({ ...data, email: event.target.value }))}
                      placeholder="you@example.com"
                      className="h-11 w-full rounded-xl border border-white/10 bg-white/[0.035] px-3.5 text-sm text-white outline-none transition placeholder:text-white/20 focus:border-emerald-300/40 focus:bg-white/[0.05]"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="mb-2 block text-xs text-white/45">{language === 'zh' ? '消息内容' : 'Message'}</span>
                  <textarea
                    required
                    rows={7}
                    maxLength={1200}
                    value={formData.message}
                    onChange={(event) => setFormData((data) => ({ ...data, message: event.target.value }))}
                    placeholder={language === 'zh' ? '简单介绍您的项目、合作方向或想法...' : 'Tell me a little about your project, collaboration, or idea...'}
                    className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.035] px-3.5 py-3 text-sm leading-6 text-white outline-none transition placeholder:text-white/20 focus:border-emerald-300/40 focus:bg-white/[0.05]"
                  />
                  <span className="mt-1.5 block text-right font-mono text-[9px] text-white/20">{formData.message.length} / 1200</span>
                </label>

                <button type="submit" className="primary-button group w-full">
                  {language === 'zh' ? '打开邮件客户端' : 'Open email client'}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>
                <p className="text-center text-[10px] leading-5 text-white/25">
                  {language === 'zh' ? '此表单不会直接发送消息，而是调用您的默认邮件客户端。' : 'This form opens your default email client; nothing is sent automatically.'}
                </p>
              </form>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
