'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import {
  Check,
  X,
  Sparkles,
  Zap,
  Building2,
  Crown,
} from 'lucide-react';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/Button';
import { packages, getFeatureLabel, formatFeatureValue, Package } from '@/data/packages';
import toast from 'react-hot-toast';

const packageIcons = {
  free: Sparkles,
  premium: Zap,
  business: Building2,
};

const packageColors = {
  free: 'from-slate-500 to-slate-600',
  premium: 'from-indigo-500 to-purple-500',
  business: 'from-amber-500 to-orange-500',
};

export default function PackagesPage() {
  const params = useParams();
  const router = useRouter();
  const locale = params.locale as string;
  const t = useTranslations('packages');
  const { user, userData } = useAuth();

  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly');
  const [loading, setLoading] = useState<string | null>(null);

  const currentPlan = userData?.subscription?.planId || 'free';

  const handleSelectPlan = async (packageId: string) => {
    if (!user) {
      router.push(`/${locale}/auth/login`);
      return;
    }

    if (packageId === currentPlan) {
      return;
    }

    if (packageId === 'free') {
      // Downgrade to free
      setLoading(packageId);
      try {
        await updateDoc(doc(db, 'users', user.uid), {
          'subscription.planId': 'free',
          'subscription.status': 'active',
          'subscription.updatedAt': serverTimestamp(),
        });
        toast.success(
          locale === 'ar'
            ? 'تم تغيير الباقة بنجاح'
            : 'Plan changed successfully'
        );
      } catch (error) {
        console.error('Error updating plan:', error);
        toast.error(locale === 'ar' ? 'حدث خطأ' : 'An error occurred');
      } finally {
        setLoading(null);
      }
      return;
    }

    // For paid plans, redirect to checkout (placeholder)
    setLoading(packageId);
    try {
      // In a real app, you would integrate with Stripe or another payment provider
      // For now, we'll just update the plan directly
      await updateDoc(doc(db, 'users', user.uid), {
        'subscription.planId': packageId,
        'subscription.billingCycle': billingCycle,
        'subscription.status': 'active',
        'subscription.startDate': serverTimestamp(),
        'subscription.updatedAt': serverTimestamp(),
      });

      toast.success(
        locale === 'ar'
          ? 'تم الاشتراك بنجاح!'
          : 'Subscribed successfully!'
      );
    } catch (error) {
      console.error('Error subscribing:', error);
      toast.error(locale === 'ar' ? 'حدث خطأ' : 'An error occurred');
    } finally {
      setLoading(null);
    }
  };

  const featuresToShow: (keyof Package['features'])[] = [
    'invitationsPerMonth',
    'contactsLimit',
    'storageGB',
    'templates',
    'watermark',
    'analytics',
    'prioritySupport',
    'customBranding',
    'apiAccess',
    'teamMembers',
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-slate-900">{t('title')}</h1>
        <p className="text-slate-500 mt-2">
          {locale === 'ar'
            ? 'اختر الباقة المناسبة لاحتياجاتك'
            : 'Choose the plan that fits your needs'}
        </p>
      </div>

      {/* Billing Toggle */}
      <div className="flex items-center justify-center gap-4">
        <span
          className={`text-sm font-medium ${
            billingCycle === 'monthly' ? 'text-slate-900' : 'text-slate-500'
          }`}
        >
          {locale === 'ar' ? 'شهري' : 'Monthly'}
        </span>
        <button
          onClick={() =>
            setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')
          }
          className="relative inline-flex h-6 w-11 items-center rounded-full bg-indigo-600"
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
              billingCycle === 'yearly' ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
        <span
          className={`text-sm font-medium ${
            billingCycle === 'yearly' ? 'text-slate-900' : 'text-slate-500'
          }`}
        >
          {locale === 'ar' ? 'سنوي' : 'Yearly'}
          <span className="ms-1 text-green-600 text-xs">
            {locale === 'ar' ? '(وفر 17%)' : '(Save 17%)'}
          </span>
        </span>
      </div>

      {/* Packages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {packages.map((pkg) => {
          const Icon = packageIcons[pkg.id as keyof typeof packageIcons];
          const gradient = packageColors[pkg.id as keyof typeof packageColors];
          const isCurrentPlan = currentPlan === pkg.id;
          const price = billingCycle === 'yearly' ? pkg.price.yearly : pkg.price.monthly;

          return (
            <div
              key={pkg.id}
              className={`card relative overflow-hidden ${
                pkg.popular ? 'ring-2 ring-indigo-500' : ''
              }`}
            >
              {/* Popular Badge */}
              {pkg.popular && (
                <div className="absolute top-0 end-0">
                  <div className="bg-indigo-500 text-white text-xs font-medium px-3 py-1 rounded-bl-lg flex items-center gap-1">
                    <Crown className="w-3 h-3" />
                    {locale === 'ar' ? 'الأكثر شعبية' : 'Most Popular'}
                  </div>
                </div>
              )}

              {/* Header */}
              <div className={`p-6 bg-gradient-to-r ${gradient} text-white`}>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/20 rounded-lg">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">
                      {pkg.name[locale as keyof typeof pkg.name]}
                    </h3>
                    <p className="text-white/80 text-sm">
                      {pkg.description[locale as keyof typeof pkg.description]}
                    </p>
                  </div>
                </div>
              </div>

              {/* Price */}
              <div className="p-6 border-b border-slate-200">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-slate-900">
                    ${price}
                  </span>
                  {price > 0 && (
                    <span className="text-slate-500">
                      /{billingCycle === 'yearly'
                        ? locale === 'ar' ? 'سنة' : 'year'
                        : locale === 'ar' ? 'شهر' : 'month'}
                    </span>
                  )}
                </div>
                {billingCycle === 'yearly' && price > 0 && (
                  <p className="text-sm text-slate-500 mt-1">
                    {locale === 'ar'
                      ? `$${(price / 12).toFixed(2)} شهرياً`
                      : `$${(price / 12).toFixed(2)}/month`}
                  </p>
                )}
              </div>

              {/* Features */}
              <div className="p-6 space-y-3">
                {featuresToShow.map((feature) => {
                  const value = pkg.features[feature];
                  const isIncluded =
                    typeof value === 'boolean' ? value : true;
                  const displayValue =
                    typeof value === 'boolean'
                      ? null
                      : formatFeatureValue(feature, value, locale);

                  // For watermark, we want to show "No watermark" if watermark is false
                  if (feature === 'watermark') {
                    return (
                      <div
                        key={feature}
                        className={`flex items-center gap-2 ${
                          !value ? 'text-slate-900' : 'text-slate-400'
                        }`}
                      >
                        {!value ? (
                          <Check className="w-4 h-4 text-green-600" />
                        ) : (
                          <X className="w-4 h-4 text-slate-400" />
                        )}
                        <span className="text-sm">
                          {getFeatureLabel(feature, locale)}
                        </span>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={feature}
                      className={`flex items-center gap-2 ${
                        isIncluded ? 'text-slate-900' : 'text-slate-400'
                      }`}
                    >
                      {isIncluded ? (
                        <Check className="w-4 h-4 text-green-600" />
                      ) : (
                        <X className="w-4 h-4 text-slate-400" />
                      )}
                      <span className="text-sm">
                        {displayValue && <strong>{displayValue}</strong>}{' '}
                        {getFeatureLabel(feature, locale)}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* CTA */}
              <div className="p-6 pt-0">
                <Button
                  className="w-full"
                  variant={isCurrentPlan ? 'secondary' : 'primary'}
                  disabled={isCurrentPlan}
                  loading={loading === pkg.id}
                  onClick={() => handleSelectPlan(pkg.id)}
                >
                  {isCurrentPlan
                    ? t('currentPlan')
                    : price === 0
                    ? locale === 'ar' ? 'ابدأ مجاناً' : 'Start Free'
                    : t('upgrade')}
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {/* FAQ or Additional Info */}
      <div className="max-w-2xl mx-auto text-center">
        <p className="text-slate-500 text-sm">
          {locale === 'ar'
            ? 'جميع الأسعار بالدولار الأمريكي. يمكنك إلغاء الاشتراك في أي وقت.'
            : 'All prices in USD. You can cancel your subscription at any time.'}
        </p>
        <p className="text-slate-500 text-sm mt-2">
          {locale === 'ar'
            ? 'هل تحتاج مساعدة؟ تواصل معنا على support@invitify.com'
            : 'Need help? Contact us at support@invitify.com'}
        </p>
      </div>
    </div>
  );
}
