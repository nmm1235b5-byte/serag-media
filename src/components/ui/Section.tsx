'use client';

import { forwardRef, HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface SectionProps extends HTMLAttributes<HTMLElement> {
  variant?: 'default' | 'alternate' | 'dark';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const Section = forwardRef<HTMLElement, SectionProps>(
  ({ className, variant = 'default', size = 'lg', children, id, ...props }, ref) => {
    const variants = {
      default: 'bg-brand-off-white',
      alternate: 'bg-white',
      dark: 'bg-brand-black text-white',
    };

    const sizes = {
      sm: 'py-12 sm:py-16',
      md: 'py-16 sm:py-20',
      lg: 'py-20 sm:py-24 lg:py-28',
      xl: 'py-24 sm:py-28 lg:py-32',
    };

    return (
      <section
        ref={ref}
        id={id}
        className={cn(variants[variant], sizes[size], className)}
        {...props}
      >
        <div className="container-main">
          {children}
        </div>
      </section>
    );
  }
);

Section.displayName = 'Section';

export const SectionHeader = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('text-center max-w-3xl mx-auto mb-12 lg:mb-16', className)}
      {...props}
    >
      {children}
    </div>
  )
);

SectionHeader.displayName = 'SectionHeader';

export const SectionTitle = forwardRef<HTMLHeadingElement, HTMLAttributes<HTMLHeadingElement>>(
  ({ className, children, ...props }, ref) => (
    <h2
      ref={ref}
      className={cn(
        'font-bold text-display-sm sm:text-display-md lg:text-display-lg text-brand-black mb-4',
        className
      )}
      {...props}
    >
      {children}
    </h2>
  )
);

SectionTitle.displayName = 'SectionTitle';

export const SectionSubtitle = forwardRef<HTMLParagraphElement, HTMLAttributes<HTMLParagraphElement>>(
  ({ className, children, ...props }, ref) => (
    <p
      ref={ref}
      className={cn('text-body-lg sm:text-body-xl text-text-secondary leading-relaxed', className)}
      {...props}
    >
      {children}
    </p>
  )
);

SectionSubtitle.displayName = 'SectionSubtitle';