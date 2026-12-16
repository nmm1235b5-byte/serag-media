'use client';

import { forwardRef } from 'react';
import { cn } from '@/lib/utils';
import { Facebook, Instagram, Linkedin, Youtube, Mail, Phone, ArrowUpRight, MapPin } from 'lucide-react';
import { CONFIG, getWhatsAppUrl } from '@/lib/config';
import Link from 'next/link';

interface FooterProps {
  className?: string;
}

export const Footer = forwardRef<HTMLDivElement, FooterProps>(
  ({ className, ...props }, ref) => {
    const currentYear = new Date().getFullYear();

    return (
      <footer
        ref={ref}
        className={cn(
          'bg-brand-black text-white',
          className
        )}
        {...props}
      >
        <div className="container-main py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
            <div className="lg:col-span-1">
              <Link
                href="/"
                className="text-2xl font-bold tracking-tight text-white no-underline block mb-4"
              >
                <span className="text-brand-black">SERAG</span> MEDIA
              </Link>
              <p className="text-gray-400 text-body-md leading-relaxed mb-6">
                وكالتك الإعلامية الشريكة للنمو والانتشار على منصات التواصل الاجتماعي.
                نقدم حلولاً إبداعية واستراتيجية تحقق نتائج حقيقية.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href={CONFIG.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-black transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href={CONFIG.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-black transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href={CONFIG.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-black transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href={CONFIG.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-black transition-colors"
                  aria-label="YouTube"
                >
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-heading-sm mb-4">خدماتنا</h4>
              <ul className="space-y-3 text-gray-300">
                <li><Link href="#services" className="hover:text-brand-black transition-colors">إدارة السوشيال ميديا</Link></li>
                <li><Link href="#services" className="hover:text-brand-black transition-colors">إنشاء المحتوى والتسويق</Link></li>
                <li><Link href="#services" className="hover:text-brand-black transition-colors">خدمات الوصول والانتشار (Reach)</Link></li>
                <li><Link href="#services" className="hover:text-brand-black transition-colors">مشاركة انستغرام (Instagram Shares)</Link></li>
                <li><Link href="#services" className="hover:text-brand-black transition-colors">توثيق تيك توك (TikTok Verification)</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-heading-sm mb-4">روابط سريعة</h4>
              <ul className="space-y-3 text-gray-300">
                <li><Link href="#overview" className="hover:text-brand-black transition-colors">نبذة عن الشركة</Link></li>
                <li><Link href="#services" className="hover:text-brand-black transition-colors">خدماتنا</Link></li>
                <li><Link href="#about" className="hover:text-brand-black transition-colors">عن الشركة</Link></li>
                <li><Link href="#team" className="hover:text-brand-black transition-colors">الفريق</Link></li>
                <li><Link href="#testimonials" className="hover:text-brand-black transition-colors">آراء العملاء</Link></li>
                <li><Link href="#faq" className="hover:text-brand-black transition-colors">الأسئلة الشائعة</Link></li>
                <li><Link href="#contact" className="hover:text-brand-black transition-colors">تواصل معنا</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-heading-sm mb-4">تواصل معنا</h4>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-brand-black flex-shrink-0" />
                  <a href={`mailto:${CONFIG.contact.email}`} className="hover:text-brand-black transition-colors">{CONFIG.contact.email}</a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-brand-black flex-shrink-0" />
                  <a href={getWhatsAppUrl('مرحباً، أود الاستفسار عن خدماتكم')} className="hover:text-brand-black transition-colors">
                    {CONFIG.contact.whatsapp} (واتساب)
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-brand-black flex-shrink-0" />
                  <span className="hover:text-brand-black transition-colors">{CONFIG.contact.address}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-body-sm">
              © {currentYear} SERAG MEDIA. جميع الحقوق محفوظة.
            </p>
            <a
              href="#"
              className="flex items-center gap-2 text-gray-400 hover:text-brand-black transition-colors text-body-sm"
            >
              <ArrowUpRight className="w-4 h-4" />
              العودة للأعلى
            </a>
          </div>
        </div>
      </footer>
    );
  }
);

Footer.displayName = 'Footer';
