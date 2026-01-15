'use client';

import { useParams, useRouter } from 'next/navigation';
import { Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';

import { RegisterForm } from '@/components/auth/RegisterForm';
import { useAuth } from '@/contexts/AuthContext';
import { useEffect } from 'react';

export default function RegisterPage() {
  const params = useParams();
  const router = useRouter();
  const locale = params.locale as string;
  const { user, loading } = useAuth();
  const t = useTranslations('app');

  useEffect(() => {
    if (!loading && user) {
      router.push(`/${locale}/dashboard`);
    }
  }, [user, loading, router, locale]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-br from-indigo-50 to-purple-50">
      <Link href={`/${locale}`} className="flex items-center gap-2 mb-8">
        <Sparkles className="w-10 h-10 text-indigo-600" />
        <span className="text-2xl font-bold text-slate-900">{t('name')}</span>
      </Link>

      <RegisterForm
        locale={locale}
        onSuccess={() => router.push(`/${locale}/dashboard`)}
      />
    </div>
  );
}
