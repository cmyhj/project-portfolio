import { forwardRef, type HTMLAttributes, type PointerEvent } from 'react';
import { cn } from '@/lib/utils';

type SpotlightCardProps = HTMLAttributes<HTMLDivElement>;

const SpotlightCard = forwardRef<HTMLDivElement, SpotlightCardProps>(
  ({ className, children, onPointerMove, onPointerLeave, ...props }, ref) => {
    const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
      const rect = event.currentTarget.getBoundingClientRect();
      event.currentTarget.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`);
      event.currentTarget.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`);
      event.currentTarget.style.setProperty('--spotlight-opacity', '1');
      onPointerMove?.(event);
    };

    const handlePointerLeave = (event: PointerEvent<HTMLDivElement>) => {
      event.currentTarget.style.setProperty('--spotlight-opacity', '0');
      onPointerLeave?.(event);
    };

    return (
      <div
        ref={ref}
        className={cn('spotlight-card', className)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        {...props}
      >
        {children}
      </div>
    );
  }
);

SpotlightCard.displayName = 'SpotlightCard';

export default SpotlightCard;
