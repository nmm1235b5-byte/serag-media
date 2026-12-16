'use client';

import { motion, HTMLMotionProps } from 'framer-motion';
import { forwardRef } from 'react';

export const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

export const slideInLeft = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export const slideInRight = {
  hidden: { opacity: 0, x: 30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export const scaleUp = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
};

interface MotionDivProps extends HTMLMotionProps<'div'> {
  variant?: 'fadeUp' | 'fadeIn' | 'slideInLeft' | 'slideInRight' | 'scaleUp' | 'stagger';
  delay?: number;
}

export const MotionDiv = forwardRef<HTMLDivElement, MotionDivProps>(
  ({ variant = 'fadeUp', delay = 0, children, className, ...props }, ref) => {
    const variants = {
      fadeUp,
      fadeIn,
      slideInLeft,
      slideInRight,
      scaleUp,
      stagger: staggerContainer,
    };

    return (
      <motion.div
        ref={ref}
        className={className}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        variants={variants[variant]}
        style={{ transitionDelay: `${delay}s` }}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);

MotionDiv.displayName = 'MotionDiv';

interface MotionSectionProps extends HTMLMotionProps<'section'> {
  variant?: 'fadeUp' | 'fadeIn';
  delay?: number;
}

export const MotionSection = forwardRef<HTMLElement, MotionSectionProps>(
  ({ variant = 'fadeUp', delay = 0, children, className, ...props }, ref) => {
    const variants = {
      fadeUp,
      fadeIn,
    };

    return (
      <motion.section
        ref={ref}
        className={className}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={variants[variant]}
        style={{ transitionDelay: `${delay}s` }}
        {...props}
      >
        {children}
      </motion.section>
    );
  }
);

MotionSection.displayName = 'MotionSection';