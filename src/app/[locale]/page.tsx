import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import {
  Sparkles,
  Send,
  Users,
  BarChart3,
  Palette,
  Calendar,
  MessageSquare,
  Share2,
  Heart,
  Cake,
  GraduationCap,
  Baby,
  Moon,
  PartyPopper,
  Mic2,
  Scissors,
  Trophy,
  Flower2,
  MoreHorizontal,
  Gem,
  CheckCircle2,
  Star,
} from 'lucide-react';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <HomeContent locale={locale} />;
}

function HomeContent({ locale }: { locale: string }) {
  const t = useTranslations('app');
  const tNav = useTranslations('nav');
  const tPackages = useTranslations('packages');

  const features = [
    {
      icon: Palette,
      title: locale === 'ar' ? 'تصميم احترافي' : 'Professional Design',
      description:
        locale === 'ar'
          ? 'محرر تصميم متكامل مع قوالب جاهزة وأدوات إبداعية'
          : 'Complete design editor with ready templates and creative tools',
    },
    {
      icon: Send,
      title: locale === 'ar' ? 'إرسال سهل' : 'Easy Sharing',
      description:
        locale === 'ar'
          ? 'شارك عبر واتساب، تليجرام، SMS وغيرها'
          : 'Share via WhatsApp, Telegram, SMS and more',
    },
    {
      icon: Users,
      title: locale === 'ar' ? 'إدارة الضيوف' : 'Guest Management',
      description:
        locale === 'ar'
          ? 'تتبع الردود والحضور بسهولة'
          : 'Track responses and attendance easily',
    },
    {
      icon: BarChart3,
      title: locale === 'ar' ? 'إحصائيات متقدمة' : 'Advanced Statistics',
      description:
        locale === 'ar'
          ? 'تابع المشاهدات والردود والرسائل'
          : 'Monitor views, responses and messages',
    },
    {
      icon: Calendar,
      title: locale === 'ar' ? 'إضافة للتقويم' : 'Calendar Integration',
      description:
        locale === 'ar'
          ? 'أضف المناسبة لتقويم الضيوف تلقائياً'
          : 'Add events to guests calendar automatically',
    },
    {
      icon: MessageSquare,
      title: locale === 'ar' ? 'رسائل وتهاني' : 'Messages & Wishes',
      description:
        locale === 'ar'
          ? 'استقبل التهاني والرسائل من ضيوفك'
          : 'Receive congratulations and messages from guests',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="fixed top-0 inset-x-0 z-50 glass border-b border-slate-200/50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href={`/${locale}`} className="flex items-center gap-2">
            <Sparkles className="w-8 h-8 text-indigo-600" />
            <span className="text-xl font-bold text-slate-900">{t('name')}</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-slate-600 hover:text-slate-900 transition-colors">
              {locale === 'ar' ? 'المميزات' : 'Features'}
            </a>
            <a href="#categories" className="text-slate-600 hover:text-slate-900 transition-colors">
              {locale === 'ar' ? 'الفئات' : 'Categories'}
            </a>
            <a href="#pricing" className="text-slate-600 hover:text-slate-900 transition-colors">
              {locale === 'ar' ? 'الأسعار' : 'Pricing'}
            </a>
          </nav>

          <div className="flex items-center gap-3">
            {/* Language Switcher */}
            <LanguageSwitcher locale={locale} />

            <Link
              href={`/${locale}/auth/login`}
              className="text-slate-600 hover:text-slate-900 font-medium hidden sm:block"
            >
              {locale === 'ar' ? 'تسجيل الدخول' : 'Login'}
            </Link>
            <Link
              href={`/${locale}/auth/register`}
              className="btn btn-primary btn-md"
            >
              {locale === 'ar' ? 'ابدأ مجاناً' : 'Start Free'}
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-700 text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            {locale === 'ar' ? 'منصة الدعوات الرقمية الأولى' : 'The #1 Digital Invitation Platform'}
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
            {t('tagline')}
          </h1>

          <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10">{t('description')}</p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href={`/${locale}/auth/register`}
              className="btn btn-primary btn-lg w-full sm:w-auto"
            >
              {locale === 'ar' ? 'أنشئ دعوتك الأولى' : 'Create Your First Invitation'}
            </Link>
            <Link
              href={`/${locale}/templates`}
              className="btn btn-outline btn-lg w-full sm:w-auto"
            >
              {locale === 'ar' ? 'استعرض القوالب' : 'Browse Templates'}
            </Link>
          </div>

          {/* Hero Visual - Invitation Cards Showcase */}
          <div className="mt-16 relative">
            <div className="absolute inset-0 bg-gradient-to-t from-slate-50 to-transparent z-10 pointer-events-none h-32 bottom-0 top-auto"></div>
            <div className="relative max-w-4xl mx-auto">
              {/* Floating invitation cards */}
              <div className="flex justify-center items-end gap-4 md:gap-8">
                {/* Left card - tilted */}
                <div className="w-32 md:w-48 transform -rotate-6 hover:rotate-0 transition-transform duration-300">
                  <div className="bg-gradient-to-br from-rose-100 to-pink-200 rounded-xl p-4 md:p-6 shadow-xl">
                    <div className="aspect-[3/4] bg-white rounded-lg shadow-inner flex flex-col items-center justify-center p-3">
                      <Heart className="w-8 md:w-12 h-8 md:h-12 text-rose-400 mb-2" />
                      <div className="w-full space-y-1">
                        <div className="h-2 bg-rose-100 rounded w-3/4 mx-auto"></div>
                        <div className="h-2 bg-rose-100 rounded w-1/2 mx-auto"></div>
                      </div>
                      <p className="text-[8px] md:text-xs text-rose-400 mt-2 font-medium">
                        {locale === 'ar' ? 'دعوة زفاف' : 'Wedding'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Center card - main */}
                <div className="w-40 md:w-56 transform hover:scale-105 transition-transform duration-300 z-10">
                  <div className="bg-gradient-to-br from-indigo-100 to-purple-200 rounded-xl p-4 md:p-6 shadow-2xl">
                    <div className="aspect-[3/4] bg-white rounded-lg shadow-inner flex flex-col items-center justify-center p-4">
                      <Sparkles className="w-10 md:w-14 h-10 md:h-14 text-indigo-500 mb-3" />
                      <div className="w-full space-y-2">
                        <div className="h-2 bg-indigo-100 rounded w-full"></div>
                        <div className="h-2 bg-indigo-100 rounded w-3/4 mx-auto"></div>
                        <div className="h-2 bg-indigo-100 rounded w-1/2 mx-auto"></div>
                      </div>
                      <div className="mt-3 flex gap-1">
                        <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                        <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                        <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                      </div>
                      <p className="text-[10px] md:text-sm text-indigo-500 mt-2 font-semibold">
                        {locale === 'ar' ? 'أنت مدعو!' : "You're Invited!"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right card - tilted */}
                <div className="w-32 md:w-48 transform rotate-6 hover:rotate-0 transition-transform duration-300">
                  <div className="bg-gradient-to-br from-amber-100 to-orange-200 rounded-xl p-4 md:p-6 shadow-xl">
                    <div className="aspect-[3/4] bg-white rounded-lg shadow-inner flex flex-col items-center justify-center p-3">
                      <Cake className="w-8 md:w-12 h-8 md:h-12 text-amber-400 mb-2" />
                      <div className="w-full space-y-1">
                        <div className="h-2 bg-amber-100 rounded w-3/4 mx-auto"></div>
                        <div className="h-2 bg-amber-100 rounded w-1/2 mx-auto"></div>
                      </div>
                      <p className="text-[8px] md:text-xs text-amber-500 mt-2 font-medium">
                        {locale === 'ar' ? 'عيد ميلاد' : 'Birthday'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-4 left-1/4 w-8 h-8 bg-indigo-200 rounded-full opacity-60 animate-pulse"></div>
              <div className="absolute top-1/4 right-1/6 w-6 h-6 bg-pink-200 rounded-full opacity-60 animate-pulse delay-150"></div>
              <div className="absolute bottom-1/4 left-1/6 w-4 h-4 bg-amber-200 rounded-full opacity-60 animate-pulse delay-300"></div>
            </div>
          </div>

          {/* Trust badges */}
          <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-slate-500">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-500" />
              <span>{locale === 'ar' ? 'مجاني للبدء' : 'Free to start'}</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-500" />
              <span>{locale === 'ar' ? 'بدون بطاقة ائتمان' : 'No credit card required'}</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-500" />
              <span>{locale === 'ar' ? '+1000 قالب' : '1000+ templates'}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white scroll-mt-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              {locale === 'ar' ? 'كل ما تحتاجه لدعوة مثالية' : 'Everything You Need for Perfect Invitations'}
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              {locale === 'ar'
                ? 'أدوات احترافية سهلة الاستخدام لإنشاء ومشاركة دعوات لا تُنسى'
                : 'Professional tools that are easy to use for creating and sharing unforgettable invitations'}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="card card-hover p-6 group"
              >
                <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center mb-4 group-hover:bg-indigo-600 transition-colors">
                  <feature.icon className="w-6 h-6 text-indigo-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-slate-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="py-20 bg-slate-50 scroll-mt-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              {locale === 'ar' ? 'لكل مناسبة دعوة مميزة' : 'A Special Invitation for Every Occasion'}
            </h2>
            <p className="text-xl text-slate-600">
              {locale === 'ar'
                ? '17 فئة رئيسية ومئات القوالب الجاهزة'
                : '17 main categories and hundreds of ready templates'}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              { ar: 'زواج', en: 'Wedding', icon: Gem, color: 'text-pink-500 bg-pink-50' },
              { ar: 'خطوبة', en: 'Engagement', icon: Heart, color: 'text-rose-500 bg-rose-50' },
              { ar: 'عيد ميلاد', en: 'Birthday', icon: Cake, color: 'text-amber-500 bg-amber-50' },
              { ar: 'تخرج', en: 'Graduation', icon: GraduationCap, color: 'text-blue-500 bg-blue-50' },
              { ar: 'مولود جديد', en: 'Baby Shower', icon: Baby, color: 'text-cyan-500 bg-cyan-50' },
              { ar: 'رمضان', en: 'Ramadan', icon: Moon, color: 'text-indigo-500 bg-indigo-50' },
              { ar: 'عيد الفطر', en: 'Eid', icon: PartyPopper, color: 'text-purple-500 bg-purple-50' },
              { ar: 'مؤتمر', en: 'Conference', icon: Mic2, color: 'text-emerald-500 bg-emerald-50' },
              { ar: 'افتتاح', en: 'Opening', icon: Scissors, color: 'text-red-500 bg-red-50' },
              { ar: 'تكريم', en: 'Award', icon: Trophy, color: 'text-yellow-500 bg-yellow-50' },
              { ar: 'عزاء', en: 'Condolence', icon: Flower2, color: 'text-slate-500 bg-slate-50' },
              { ar: 'والمزيد...', en: 'And more...', icon: MoreHorizontal, color: 'text-indigo-500 bg-indigo-50' },
            ].map((category, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-4 text-center shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-slate-100 group"
              >
                <div className={`w-12 h-12 rounded-xl ${category.color} flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform`}>
                  <category.icon className="w-6 h-6" />
                </div>
                <span className="text-sm font-medium text-slate-700">
                  {locale === 'ar' ? category.ar : category.en}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section id="pricing" className="py-20 bg-white scroll-mt-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              {tPackages('title')}
            </h2>
            <p className="text-xl text-slate-600">
              {locale === 'ar' ? 'ابدأ مجاناً وترقى حسب احتياجاتك' : 'Start free and upgrade as you need'}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Free Plan */}
            <div className="card p-6">
              <h3 className="text-xl font-bold text-slate-900 mb-2">{tPackages('free')}</h3>
              <div className="text-3xl font-bold text-slate-900 mb-6">
                $0
                <span className="text-base font-normal text-slate-500">
                  /{locale === 'ar' ? 'شهر' : 'month'}
                </span>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center gap-2 text-slate-600">
                  <span className="text-green-500">✓</span>
                  3 {tPackages('invitationsPerMonth')}
                </li>
                <li className="flex items-center gap-2 text-slate-600">
                  <span className="text-green-500">✓</span>
                  50 {tPackages('contactsLimit')}
                </li>
                <li className="flex items-center gap-2 text-slate-600">
                  <span className="text-green-500">✓</span>
                  {locale === 'ar' ? 'قوالب محدودة' : 'Limited templates'}
                </li>
              </ul>
              <Link href={`/${locale}/auth/register`} className="btn btn-outline btn-md w-full">
                {locale === 'ar' ? 'ابدأ مجاناً' : 'Start Free'}
              </Link>
            </div>

            {/* Premium Plan */}
            <div className="card p-6 border-2 border-indigo-600 relative">
              <div className="absolute -top-3 inset-x-0 flex justify-center">
                <span className="bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                  {locale === 'ar' ? 'الأكثر شعبية' : 'Most Popular'}
                </span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{tPackages('premium')}</h3>
              <div className="text-3xl font-bold text-slate-900 mb-6">
                $9.99
                <span className="text-base font-normal text-slate-500">
                  /{locale === 'ar' ? 'شهر' : 'month'}
                </span>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center gap-2 text-slate-600">
                  <span className="text-green-500">✓</span>
                  {locale === 'ar' ? 'دعوات غير محدودة' : 'Unlimited invitations'}
                </li>
                <li className="flex items-center gap-2 text-slate-600">
                  <span className="text-green-500">✓</span>
                  500 {tPackages('contactsLimit')}
                </li>
                <li className="flex items-center gap-2 text-slate-600">
                  <span className="text-green-500">✓</span>
                  {tPackages('allTemplates')}
                </li>
                <li className="flex items-center gap-2 text-slate-600">
                  <span className="text-green-500">✓</span>
                  {tPackages('noWatermark')}
                </li>
              </ul>
              <Link href={`/${locale}/auth/register`} className="btn btn-primary btn-md w-full">
                {tPackages('upgrade')}
              </Link>
            </div>

            {/* Business Plan */}
            <div className="card p-6">
              <h3 className="text-xl font-bold text-slate-900 mb-2">{tPackages('business')}</h3>
              <div className="text-3xl font-bold text-slate-900 mb-6">
                $29.99
                <span className="text-base font-normal text-slate-500">
                  /{locale === 'ar' ? 'شهر' : 'month'}
                </span>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center gap-2 text-slate-600">
                  <span className="text-green-500">✓</span>
                  {locale === 'ar' ? 'كل مميزات Premium' : 'All Premium features'}
                </li>
                <li className="flex items-center gap-2 text-slate-600">
                  <span className="text-green-500">✓</span>
                  {locale === 'ar' ? 'جهات اتصال غير محدودة' : 'Unlimited contacts'}
                </li>
                <li className="flex items-center gap-2 text-slate-600">
                  <span className="text-green-500">✓</span>
                  {tPackages('analytics')}
                </li>
                <li className="flex items-center gap-2 text-slate-600">
                  <span className="text-green-500">✓</span>
                  {tPackages('prioritySupport')}
                </li>
              </ul>
              <Link href={`/${locale}/auth/register`} className="btn btn-outline btn-md w-full">
                {tPackages('upgrade')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            {locale === 'ar' ? 'جاهز لإنشاء دعوتك الأولى؟' : 'Ready to Create Your First Invitation?'}
          </h2>
          <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
            {locale === 'ar'
              ? 'انضم لآلاف المستخدمين الذين يثقون بنا لمناسباتهم الخاصة'
              : 'Join thousands of users who trust us for their special occasions'}
          </p>
          <Link
            href={`/${locale}/auth/register`}
            className="btn bg-white text-indigo-600 hover:bg-slate-100 btn-lg"
          >
            {locale === 'ar' ? 'ابدأ الآن مجاناً' : 'Start Now for Free'}
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-8 h-8 text-indigo-400" />
                <span className="text-xl font-bold text-white">{t('name')}</span>
              </div>
              <p className="text-sm">{t('description')}</p>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">
                {locale === 'ar' ? 'روابط سريعة' : 'Quick Links'}
              </h4>
              <ul className="space-y-2">
                <li>
                  <Link href={`/${locale}/templates`} className="hover:text-white transition-colors">
                    {tNav('templates')}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/pricing`} className="hover:text-white transition-colors">
                    {tNav('pricing')}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/about`} className="hover:text-white transition-colors">
                    {tNav('about')}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">
                {locale === 'ar' ? 'قانوني' : 'Legal'}
              </h4>
              <ul className="space-y-2">
                <li>
                  <Link href={`/${locale}/terms`} className="hover:text-white transition-colors">
                    {locale === 'ar' ? 'الشروط والأحكام' : 'Terms of Service'}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/privacy`} className="hover:text-white transition-colors">
                    {locale === 'ar' ? 'سياسة الخصوصية' : 'Privacy Policy'}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">
                {locale === 'ar' ? 'تابعنا' : 'Follow Us'}
              </h4>
              <div className="flex gap-4">
                <a href="#" className="hover:text-white transition-colors">
                  <Share2 className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 text-center text-sm">
            <p>
              © {new Date().getFullYear()} {t('name')}.{' '}
              {locale === 'ar' ? 'جميع الحقوق محفوظة' : 'All rights reserved'}.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
