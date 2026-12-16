'use client';

import { useState, useEffect } from 'react';
import { forwardRef } from 'react';
import { cn } from '@/lib/utils';
import { Menu, X, ChevronDown } from 'lucide-react';
import Link from 'next/link';

const navItems = [
  { href: '#services', label: 'خدماتنا' },
  { href: '#about', label: 'عن الشركة' },
  { href: '#team', label: 'الفريق' },
  { href: '#testimonials', label: 'آراء العملاء' },
  { href: '#faq', label: 'الأسئلة' },
  { href: '#contact', label: 'تواصل' },
];

interface HeaderProps {
  className?: string;
}

export const Header = forwardRef<HTMLDivElement, HeaderProps>(
  ({ className, ...props }, ref) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
      const handleScroll = () => {
        setIsScrolled(window.scrollY > 20);
      };
      window.addEventListener('scroll', handleScroll, { passive: true });
      return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const closeMobileMenu = () => setIsMobileMenuOpen(false);

    return (
      <header
        ref={ref}
        className={cn(
          'fixed w-full bg-white/95 backdrop-blur-md border-b border-gray-100',
          'z-50 transition-all duration-fast',
          isScrolled && 'shadow-md',
          className
        )}
        {...props}
      >
        <nav className="container-main" aria-label="التنقل الرئيسي">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link
              href="/"
              className="text-2xl font-bold tracking-tight text-brand-black no-underline flex items-center gap-2"
              aria-label="SERAG MEDIA - الرئيسية"
            >
              <span className="text-brand-black">SERAG</span> MEDIA
            </Link>

            <div className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-body-md font-medium text-text-secondary hover:text-brand-black transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-0.5 after:bg-brand-black after:scale-x-0 after:origin-bottom-right hover:after:scale-x-100 after:origin-bottom-left transition-transform duration-fast"
                >
                  {item.label}
                </Link>
              ))}
              <a
                href="#contact"
                className="btn-primary hidden sm:inline-flex"
              >
                تواصل معنا
              </a>
            </div>

            <div className="md:hidden flex items-center gap-2">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-lg text-text-primary hover:bg-gray-100 transition-colors"
                aria-label={isMobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {isMobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-100 animate-slide-down">
              <div className="flex flex-col gap-2">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="px-4 py-3 text-body-md font-medium text-text-secondary hover:text-brand-black hover:bg-gray-50 rounded-lg transition-colors"
                    onClick={closeMobileMenu}
                  >
                    {item.label}
                  </Link>
                ))}
                <a
                  href="#contact"
                  className="btn-primary text-center mt-2"
                  onClick={closeMobileMenu}
                >
                  تواصل معنا
                </a>
              </div>
            </div>
          )}
        </nav>
      </header>
    );
  }
);

Header.displayName = 'Header';
