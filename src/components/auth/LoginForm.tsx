'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTranslations } from 'next-intl';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';
import Link from 'next/link';

import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

const loginSchema = z.object({
  email: z.string().email('invalidEmail'),
  password: z.string().min(6, 'invalidPassword'),
});

type LoginFormData = z.infer<typeof loginSchema>;

interface LoginFormProps {
  onSuccess?: () => void;
  locale: string;
}

export function LoginForm({ onSuccess, locale }: LoginFormProps) {
  const t = useTranslations('auth');
  const tErrors = useTranslations('errors');
  const { signIn, signInWithGoogle } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setLoading(true);
    try {
      await signIn(data.email, data.password);
      toast.success(t('login') + ' ✓');
      onSuccess?.();
    } catch (error: unknown) {
      const firebaseError = error as { code?: string };
      if (firebaseError.code === 'auth/user-not-found') {
        toast.error(tErrors('userNotFound'));
      } else if (firebaseError.code === 'auth/wrong-password') {
        toast.error(tErrors('wrongPassword'));
      } else {
        toast.error(tErrors('somethingWentWrong'));
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setGoogleLoading(true);
    try {
      await signInWithGoogle();
      toast.success(t('login') + ' ✓');
      onSuccess?.();
    } catch (error: unknown) {
      console.error('Google Sign-In Error:', error);
      const firebaseError = error as { code?: string; message?: string };
      if (firebaseError.code === 'auth/popup-closed-by-user') {
        toast.error(tErrors('popupClosed') || 'Sign-in cancelled');
      } else if (firebaseError.code === 'auth/popup-blocked') {
        toast.error(tErrors('popupBlocked') || 'Popup was blocked. Please allow popups.');
      } else if (firebaseError.code === 'auth/unauthorized-domain') {
        toast.error('Domain not authorized in Firebase');
      } else {
        toast.error(firebaseError.message || tErrors('somethingWentWrong'));
      }
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-slate-900">{t('login')}</h1>
        </div>

        {/* Google Sign In */}
        <Button
          type="button"
          variant="outline"
          className="w-full mb-6"
          onClick={handleGoogleSignIn}
          loading={googleLoading}
          icon={
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="currentColor"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="currentColor"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="currentColor"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
          }
        >
          {t('continueWithGoogle')}
        </Button>

        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-white text-slate-500">{t('orContinueWith')}</span>
          </div>
        </div>

        {/* Email/Password Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            {...register('email')}
            type="email"
            label={t('email')}
            placeholder="example@email.com"
            icon={<Mail className="w-5 h-5" />}
            error={errors.email ? tErrors(errors.email.message as string) : undefined}
          />

          <div className="relative">
            <Input
              {...register('password')}
              type={showPassword ? 'text' : 'password'}
              label={t('password')}
              placeholder="••••••••"
              icon={<Lock className="w-5 h-5" />}
              error={errors.password ? tErrors(errors.password.message as string) : undefined}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute end-3 top-9 text-slate-400 hover:text-slate-600"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>

          <div className="flex items-center justify-end">
            <Link
              href={`/${locale}/auth/forgot-password`}
              className="text-sm text-indigo-600 hover:text-indigo-700"
            >
              {t('forgotPassword')}
            </Link>
          </div>

          <Button type="submit" className="w-full" size="lg" loading={loading}>
            {t('login')}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          {t('dontHaveAccount')}{' '}
          <Link
            href={`/${locale}/auth/register`}
            className="text-indigo-600 hover:text-indigo-700 font-medium"
          >
            {t('register')}
          </Link>
        </p>
      </div>
    </div>
  );
}
