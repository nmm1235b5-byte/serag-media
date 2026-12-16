'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Users, Target, Video, Shield, Share, MapPin, Phone, Mail, Clock, Star, Award, TrendingUp, Building2, Briefcase, CheckCircle2, Facebook, Instagram, Linkedin, Youtube, MessageSquare, ArrowRight, ChevronDown, ChevronRight
} from 'lucide-react';
import { Section, SectionHeader, SectionTitle, SectionSubtitle } from '@/components/ui/Section';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { CONFIG, getWhatsAppUrl } from '@/lib/config';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const iconMap: Record<string, any> = {
  Users, Target, Video, Shield, Share, Briefcase, Award, TrendingUp,
};

export default function Home() {
  const whatsappUrl = getWhatsAppUrl('مرحباً، عايز استفسر عن خدماتكم');
  const facebookUrl = CONFIG.social.facebook;
  const emailUrl = `mailto:${CONFIG.contact.email}`;
  const phoneUrl = `tel:${CONFIG.contact.phone}`;

  return (
    <div className="flex flex-col min-h-screen bg-brand-off-white">
      {/* Top Bar */}
      <div className="bg-black text-white py-2 hidden md:block">
        <Container className="flex items-center justify-between">
          <div className="flex items-center gap-6 text-sm">
            <span className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              {CONFIG.contact.city}، {CONFIG.contact.address}
            </span>
            <span className="flex items-center gap-1">
              <Phone className="w-4 h-4" />
              {CONFIG.contact.phone}
            </span>
            <span className="flex items-center gap-1">
              <Mail className="w-4 h-4" />
              {CONFIG.contact.email}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a href={facebookUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gray-400 transition-colors" aria-label="فيسبوك">
              <Facebook className="w-5 h-5" />
            </a>
            <a href={CONFIG.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-gray-400 transition-colors" aria-label="انستغرام">
              <Instagram className="w-5 h-5" />
            </a>
            <a href={CONFIG.social.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-gray-400 transition-colors" aria-label="لينكد إن">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href={CONFIG.social.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-gray-400 transition-colors" aria-label="يوتيوب">
              <Youtube className="w-5 h-5" />
            </a>
          </div>
        </Container>
      </div>

      {/* Hero / Company Overview - 2-col layout like manhom.com */}
      <section id="overview" className="bg-white py-12 md:py-16">
        <Container>
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Main Content - 75% width */}
            <div className="lg:col-span-3 space-y-6">
              {/* Company Header */}
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-black mb-4">{CONFIG.brand.name}</h2>
                <p className="text-gray-600 leading-relaxed mb-4">{CONFIG.brand.description}</p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">{CONFIG.brand.category}</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">تأسست {CONFIG.brand.established}</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">{CONFIG.brand.employees}</span>
                </div>
              </div>

              {/* General Info Accordion - like manhom */}
              <details className="group card border border-gray-200 bg-gray-50">
                <summary className="flex items-center justify-between p-5 cursor-pointer list-none bg-white border-b border-gray-200">
                  <h3 className="font-semibold text-black pr-4 flex items-center gap-2">
                    <ChevronRight className="w-5 h-5 text-gray-400 transition-transform group-open:rotate-90 flex-shrink-0" />
                    معلومات عامة
                  </h3>
                  <span className="text-sm text-gray-500 flex-shrink-0">معلومات مضافة من الشركة</span>
                </summary>
                <div className="px-5 pb-5 text-gray-600 leading-relaxed animate-slide-down">
                  <p className="mb-4">{CONFIG.brand.description}</p>
                  <p className="mb-4">فريقنا بيجمع بين الخبرة الاستراتيجية والإبداع في صناعة المحتوى، وبنستخدم أحدث الأدوات والتقنيات في الإعلانات المدفوعة والتحليلات. بنفهم السوق المصري والعربي كويس، وبنعرف إزاي نخلي علامتك تبرز في زحمة المنافسة.</p>
                  <p>من إدارة الحسابات اليومية لحملات الوصول الضخمة، من صناعة ريلز وفيديوهات تيك توك لتوثيق الحسابات بالشارة الزرقاء - بنغطي كل احتياجاتك الرقمية تحت سقف واحد.</p>
                </div>
              </details>

              {/* Contact Info */}
              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-lg font-semibold text-black mb-4">معلومات التواصل</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                    <div className="w-10 h-10 rounded-lg bg-black/10 flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-black" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">العنوان</p>
                      <p className="font-medium text-black">{CONFIG.contact.city}، {CONFIG.contact.address}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                    <div className="w-10 h-10 rounded-lg bg-black/10 flex items-center justify-center">
                      <Phone className="w-5 h-5 text-black" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">التليفون</p>
                      <p className="font-medium text-black">{CONFIG.contact.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                    <div className="w-10 h-10 rounded-lg bg-black/10 flex items-center justify-center">
                      <Mail className="w-5 h-5 text-black" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">الإيميل</p>
                      <p className="font-medium text-black">{CONFIG.contact.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                    <div className="w-10 h-10 rounded-lg bg-black/10 flex items-center justify-center">
                      <Clock className="w-5 h-5 text-black" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">ساعات العمل</p>
                      <p className="font-medium text-black">{CONFIG.contact.businessHours}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Company Links */}
              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-lg font-semibold text-black mb-4">روابط الشركة</h3>
                <div className="flex flex-wrap gap-3">
                  <a href={facebookUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                    <Facebook className="w-5 h-5 text-blue-600" />
                    <span className="text-sm font-medium text-gray-700">الصفحة الرسمية على فيسبوك</span>
                  </a>
                  <a href={CONFIG.social.facebookPersonal} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                    <Facebook className="w-5 h-5 text-blue-600" />
                    <span className="text-sm font-medium text-gray-700">الحساب الشخصي للمؤسس</span>
                  </a>
                  <a href={CONFIG.social.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                    <Instagram className="w-5 h-5 text-pink-600" />
                    <span className="text-sm font-medium text-gray-700">انستغرام</span>
                  </a>
                  <a href={CONFIG.social.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                    <Linkedin className="w-5 h-5 text-blue-700" />
                    <span className="text-sm font-medium text-gray-700">لينكد إن</span>
                  </a>
                  <a href={CONFIG.social.youtube} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                    <Youtube className="w-5 h-5 text-red-600" />
                    <span className="text-sm font-medium text-gray-700">يوتيوب</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Sidebar - 25% width - Quick Actions, Stats, Categories */}
            <div className="lg:col-span-1 space-y-6">
              {/* Quick Contact Actions */}
              <div className="bg-black text-white rounded-xl p-6 sticky top-24">
                <h3 className="font-semibold text-lg mb-4">تواصل معانا دلوقتي</h3>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="block w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg text-center mb-3 transition-colors flex items-center justify-center gap-2">
                  <MessageSquare className="w-5 h-5" />
                  راسلنا على واتساب
                </a>
                <a href={emailUrl} className="block w-full bg-gray-800 hover:bg-gray-700 text-white font-semibold py-3 px-4 rounded-lg text-center transition-colors flex items-center justify-center gap-2">
                  <Mail className="w-5 h-5" />
                  ابعت إيميل
                </a>
                <a href={phoneUrl} className="block w-full bg-gray-800 hover:bg-gray-700 text-white font-semibold py-3 px-4 rounded-lg text-center transition-colors flex items-center justify-center gap-2">
                  <Phone className="w-5 h-5" />
                  اتصل بينا
                </a>
              </div>

              {/* Stats */}
              <div className="bg-white border border-gray-200 rounded-xl p-6 sticky top-24" style={{top: '200px'}}>
                <h3 className="font-semibold text-lg text-black mb-4">أرقام بتتكلم عنا</h3>
                <div className="space-y-4">
                  {[
                    { value: CONFIG.stats.clients, label: 'عميل سعيد' },
                    { value: CONFIG.stats.projects, label: 'مشروع منجز' },
                    { value: CONFIG.stats.reach, label: 'إجمالي الوصول' },
                    { value: CONFIG.stats.satisfaction, label: 'معدل الرضا' },
                  ].map((stat) => (
                    <div key={stat.label} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                      <span className="text-gray-600">{stat.label}</span>
                      <span className="font-bold text-black">{stat.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Categories */}
              <div className="bg-white border border-gray-200 rounded-xl p-6 sticky top-24" style={{top: '420px'}}>
                <h3 className="font-semibold text-lg text-black mb-4">التصنيف</h3>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">تسويق إلكتروني</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">سوشيال ميديا</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">صناعة محتوى</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">إعلانات مدفوعة</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">توثيق حسابات</span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Services Section */}
      <section id="services" className="bg-gray-50 py-16 md:py-20">
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-black mb-4">خدماتنا</h2>
            <p className="text-gray-600 text-lg">بنقدم مجموعة متكاملة من الخدمات تساعد علامتك التجارية تكبر وتوصل لجمهورها</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CONFIG.services.map((service, index) => (
              <motion.div key={service.id} initial={{ opacity: 1, y: 0 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ delay: index * 0.1 }}>
                <Card className="h-full border border-gray-200 hover:shadow-lg transition-shadow border-l-4 border-l-black">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center mb-4">
                      {(() => {
                        const Icon = iconMap[service.icon] || Users;
                        return <Icon className="w-6 h-6 text-black" />;
                      })()}
                    </div>
                    <CardTitle>{service.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2 text-sm text-gray-600">
                          <CheckCircle2 className="w-4 h-4 text-black flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline w-full mt-4 flex items-center justify-center gap-2"
                    >
                      اطلب الخدمة
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* About Section */}
      <section id="about" className="bg-white py-16 md:py-20">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-black mb-6">عن شركة SERAG MEDIA</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>SERAG MEDIA شركة مصرية متخصصة في التسويق الإلكتروني وإدارة السوشيال ميديا، بنساعد الشركات والعلامات التجارية من كل الأحجام توصل لجمهورها المستهدف وتحقق نمو حقيقي على المنصات الرقمية.</p>
                <p>فريقنا بيجمع بين الخبرة الاستراتيجية والإبداع في صناعة المحتوى، وبنستخدم أحدث الأدوات والتقنيات في الإعلانات المدفوعة والتحليلات. بنفهم السوق المصري والعربي كويس، وبنعرف إزاي نخلي علامتك تبرز في زحمة المنافسة.</p>
                <p>من إدارة الحسابات اليومية لحملات الوصول الضخمة، من صناعة ريلز وفيديوهات تيك توك لتوثيق الحسابات بالشارة الزرقاء - بنغطي كل احتياجاتك الرقمية تحت سقف واحد.</p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button variant="secondary" onClick={() => window.open(whatsappUrl, '_blank')}>
                  ابدأ مشروعك معانا
                </Button>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { icon: 'Briefcase', title: 'سنين خبرة', value: '8+' },
                { icon: 'Users', title: 'فريق متخصص', value: '15+' },
                { icon: 'Award', title: 'جوائز وتكريمات', value: '5+' },
                { icon: 'TrendingUp', title: 'نسبة نجاح', value: '98%' },
              ].map((stat, index) => (
                <motion.div key={stat.title} initial={{ opacity: 1, y: 0 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
                  <Card className="border border-gray-200">
                    <CardContent className="p-6 text-center">
                      <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center mx-auto mb-3">
                        {(() => {
                          const Icon = iconMap[stat.icon] || Users;
                          return <Icon className="w-6 h-6 text-black" />;
                        })()}
                      </div>
                      <p className="text-2xl font-bold text-black">{stat.value}</p>
                      <p className="text-sm text-gray-500">{stat.title}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Team Section */}
      <section id="team" className="bg-gray-50 py-16 md:py-20">
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-black mb-4">فريق العمل</h2>
            <p className="text-gray-600">ناس محترفة بتفهم شغلك وبتشتغل معاك كشريك مش كموظف</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {CONFIG.team.map((member, index) => (
              <motion.div key={member.name} initial={{ opacity: 1, y: 0 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
                <Card className="border border-gray-200 text-center">
                  <CardHeader>
                    <div className="w-24 h-24 rounded-full bg-gray-100 mx-auto mb-4 flex items-center justify-center">
                      <Users className="w-10 h-10 text-gray-400" />
                    </div>
                    <CardTitle>{member.name}</CardTitle>
                    <p className="text-sm text-gray-500">{member.role}</p>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 text-sm">{member.bio}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="bg-white py-16 md:py-20">
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-black mb-4">آراء العملاء</h2>
            <p className="text-gray-600">شوف بنفسك إيش بيقولوا عنا</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {CONFIG.testimonials.map((testimonial, index) => (
              <motion.div key={index} initial={{ opacity: 1, y: 0 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
                <Card className="h-full border border-gray-200">
                  <CardContent className="pt-6">
                    <div className="flex gap-1 mb-4">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-gray-600 mb-6 leading-relaxed">"{testimonial.content}"</p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                        <Users className="w-5 h-5 text-gray-400" />
                      </div>
                      <div>
                        <p className="font-semibold text-black">{testimonial.name}</p>
                        <p className="text-sm text-gray-500">{testimonial.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Clients */}
      <section id="clients" className="bg-gray-50 py-16 md:py-20">
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-black mb-4">بعض العملاء اللي اشتغلنا معاهم</h2>
            <p className="text-gray-600">شركات ومؤسسات وثقت فيا وبنفتخر بالشراكة معاهم</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CONFIG.clients.map((client, index) => (
              <motion.div key={index} initial={{ opacity: 1, y: 0 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}>
                <Card className="border border-gray-200 hover:shadow-md transition-shadow">
                  <CardContent className="p-6 text-center">
                    <Building2 className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p className="font-medium text-black">{client}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-white py-16 md:py-20">
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-black mb-4">الأسئلة الشائعة</h2>
            <p className="text-gray-600">إجابات سريعة لأكتر الأسئلة اللي بنسألهالها</p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {CONFIG.services.flatMap(s => (s as any).faq || []).concat([
              { q: 'إزاي أبدأ معاكم؟', a: 'بسيط - تواصل معانا على الواتساب أو الإيميل، نحدد مكالمة اكتشاف مجانية، نفهم هدفك، نبعتللك العرض، ونبدأ لما توافق.' },
              { q: 'بتاخدوا فلوس مقدماً؟', a: 'بناخد 50% مقدماً والباقي عند التسليم أو حسب الاتفاق في العقد.' },
              { q: 'في عقود طويلة الأمد؟', a: 'بنفضل الشراكات الطويلة، بس بنبدأ بمشروع تجريبي لنتأكد من التوافق.' },
            ]).map((faq, index) => (
              <motion.div key={index} initial={{ opacity: 1, y: 0 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05 }}>
                <details className="group card border border-gray-200">
                  <summary className="flex items-center justify-between p-5 cursor-pointer list-none">
                    <h3 className="font-semibold text-black pr-4">{faq.q}</h3>
                    <ChevronDown className="w-5 h-5 text-gray-400 transition-transform group-open:rotate-180 flex-shrink-0" />
                  </summary>
                  <div className="px-5 pb-5 text-gray-600 leading-relaxed animate-slide-down">
                    {faq.a}
                  </div>
                </details>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Footer CTA */}
      <section id="contact" className="bg-black text-white py-16 md:py-20">
        <Container className="text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">مستعد تبدأ معانا؟</h2>
          <p className="text-gray-400 max-w-2xl mx-auto mb-8 text-lg">خلينا نتكلم عن مشروعك ونشوف إزاي نقدر نساعدك تكبر</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-primary bg-green-600 hover:bg-green-700">
              <MessageSquare className="w-4 h-4" />
              تواصل واتساب
            </a>
            <a href={emailUrl} className="btn-secondary border-white text-white hover:bg-gray-800">
              <Mail className="w-4 h-4" />
              ابعت إيميل
            </a>
            <a href={facebookUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary border-white text-white hover:bg-gray-800">
              <Facebook className="w-4 h-4" />
              فيسبوك
            </a>
          </div>
        </Container>
      </section>
    </div>
  );
}
