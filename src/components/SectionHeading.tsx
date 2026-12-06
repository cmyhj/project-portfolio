import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: 'left' | 'center';
  aside?: ReactNode;
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  aside,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'mb-12 flex flex-col gap-6 lg:mb-16 lg:flex-row lg:items-end lg:justify-between',
        align === 'center' && 'items-center text-center lg:flex-col lg:items-center',
        className
      )}
    >
      <div className={cn('max-w-3xl', align === 'center' && 'mx-auto')}>
        <div className={cn('mb-5 flex items-center gap-3', align === 'center' && 'justify-center')}>
          <span className="h-px w-8 bg-emerald-300/70" />
          <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-emerald-300">
            {eyebrow}
          </span>
          {align === 'center' && <span className="h-px w-8 bg-emerald-300/70" />}
        </div>
        <h2 className="text-balance text-3xl font-semibold leading-[1.12] tracking-[-0.035em] text-white sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        {description && (
          <p className={cn('mt-5 max-w-2xl text-sm leading-7 text-white/55 sm:text-base', align === 'center' && 'mx-auto')}>
            {description}
          </p>
        )}
      </div>
      {aside}
    </div>
  );
}
