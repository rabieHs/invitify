'use client';

import React, { useState, Suspense } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Crown,
  Plus,
  Maximize2,
} from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { categories, eventTypes, getEventTypesByCategory } from '@/data/categories';
import { getTemplatesByEventAndSize, Template } from '@/data/templates';
import { canvasSizes, canvasSizeCategories, CanvasSize } from '@/data/canvasSizes';
import { cn } from '@/lib/utils';
import { Locale } from '@/i18n/config';
import { useAuth } from '@/contexts/AuthContext';

function NewInvitationContent() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const locale = params.locale as Locale;
  const t = useTranslations('invitation');
  const { userData } = useAuth();

  const initialCategory = searchParams.get('category') || '';
  const initialEvent = searchParams.get('event') || '';

  const [step, setStep] = useState(initialCategory ? (initialEvent ? 3 : 2) : 1);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedEvent, setSelectedEvent] = useState(initialEvent);
  const [selectedSize, setSelectedSize] = useState<CanvasSize | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [activeSizeCategory, setActiveSizeCategory] = useState<string>('portrait');

  const isPremiumUser = userData?.subscription?.planId !== 'free';
  const isArabic = locale === 'ar';

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setStep(2);
  };

  const handleEventSelect = (eventId: string) => {
    setSelectedEvent(eventId);
    setStep(3);
  };

  const handleSizeSelect = (size: CanvasSize) => {
    setSelectedSize(size);
    setStep(4);
  };

  const handleTemplateSelect = (templateId: string | null) => {
    setSelectedTemplate(templateId);
  };

  const handleContinueToEditor = () => {
    const templateParam = selectedTemplate ? `&template=${selectedTemplate}` : '';
    const sizeParam = selectedSize ? `&size=${selectedSize.id}` : '';
    router.push(
      `/${locale}/editor?category=${selectedCategory}&event=${selectedEvent}${sizeParam}${templateParam}`
    );
  };

  const getIcon = (iconName: string) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const icons = LucideIcons as any;
    return icons[iconName] || LucideIcons.Circle;
  };

  const selectedCategoryData = categories.find((c) => c.id === selectedCategory);
  const categoryEvents = selectedCategory ? getEventTypesByCategory(selectedCategory) : [];
  const selectedEventData = eventTypes.find((e) => e.id === selectedEvent);

  // Filter canvas sizes by active category
  const filteredSizes = canvasSizes.filter((size) => size.category === activeSizeCategory);

  // Get templates for selected event and size
  const eventTemplates = selectedEvent && selectedSize
    ? getTemplatesByEventAndSize(selectedEvent, selectedSize.id)
    : [];

  const stepLabels = [
    { key: 1, label: t('selectCategory') },
    { key: 2, label: t('selectEvent') },
    { key: 3, label: isArabic ? 'اختر الحجم' : 'Select Size' },
    { key: 4, label: t('selectTemplate') },
  ];

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        {step === 1 ? (
          <Link
            href={`/${locale}/invitations`}
            className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-4"
          >
            <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
            {isArabic ? 'العودة للدعوات' : 'Back to Invitations'}
          </Link>
        ) : (
          <button
            onClick={() => setStep(step - 1)}
            className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-4"
          >
            <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
            {isArabic ? 'الخطوة السابقة' : 'Previous Step'}
          </button>
        )}
        <h1 className="text-2xl font-bold text-slate-900">{t('newInvitation')}</h1>
      </div>

      {/* Steps Indicator */}
      <div className="flex items-center gap-2 mb-8">
        {[1, 2, 3, 4].map((s) => (
          <React.Fragment key={s}>
            <div
              className={cn(
                'w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors',
                step >= s
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-400'
              )}
            >
              {step > s ? <Check className="w-4 h-4" /> : s}
            </div>
            {s < 4 && (
              <div
                className={cn(
                  'flex-1 h-1 rounded-full transition-colors',
                  step > s ? 'bg-indigo-600' : 'bg-slate-100'
                )}
              />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Step Labels */}
      <div className="flex justify-between mb-8 text-sm">
        {stepLabels.map((item) => (
          <span
            key={item.key}
            className={cn(
              step >= item.key ? 'text-indigo-600 font-medium' : 'text-slate-400',
              'text-center flex-1'
            )}
          >
            {item.label}
          </span>
        ))}
      </div>

      {/* Step 1: Select Category */}
      {step === 1 && (
        <div>
          <h2 className="text-lg font-semibold text-slate-900 mb-4">{t('selectCategory')}</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.map((category) => {
              const Icon = getIcon(category.icon);
              return (
                <button
                  key={category.id}
                  onClick={() => handleCategorySelect(category.id)}
                  className={cn(
                    'p-4 rounded-xl border-2 text-start transition-all hover:shadow-md',
                    selectedCategory === category.id
                      ? 'border-indigo-600 bg-indigo-50'
                      : 'border-slate-200 hover:border-slate-300'
                  )}
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center mb-3"
                    style={{ backgroundColor: `${category.color}20` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: category.color }} />
                  </div>
                  <h3 className="font-medium text-slate-900 text-sm mb-1">
                    {category.name[locale]}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2">
                    {category.description[locale]}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Step 2: Select Event Type */}
      {step === 2 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <button
              onClick={() => setStep(1)}
              className="text-slate-600 hover:text-slate-900"
            >
              <ArrowLeft className="w-5 h-5 rtl:rotate-180" />
            </button>
            <h2 className="text-lg font-semibold text-slate-900">
              {selectedCategoryData?.name[locale]} - {t('selectEvent')}
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {categoryEvents.map((event) => (
              <button
                key={event.id}
                onClick={() => handleEventSelect(event.id)}
                className={cn(
                  'p-4 rounded-xl border-2 text-start transition-all hover:shadow-md',
                  selectedEvent === event.id
                    ? 'border-indigo-600 bg-indigo-50'
                    : 'border-slate-200 hover:border-slate-300'
                )}
              >
                <h3 className="font-medium text-slate-900 mb-1">{event.name[locale]}</h3>
                <p className="text-sm text-slate-500">{event.description[locale]}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 3: Select Canvas Size */}
      {step === 3 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <button
              onClick={() => setStep(2)}
              className="text-slate-600 hover:text-slate-900"
            >
              <ArrowLeft className="w-5 h-5 rtl:rotate-180" />
            </button>
            <h2 className="text-lg font-semibold text-slate-900">
              {selectedEventData?.name[locale]} - {isArabic ? 'اختر حجم التصميم' : 'Select Design Size'}
            </h2>
          </div>

          {/* Size Category Tabs */}
          <div className="flex flex-wrap gap-2 mb-6 border-b border-slate-200 pb-4">
            {canvasSizeCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveSizeCategory(category.id)}
                className={cn(
                  'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                  activeSizeCategory === category.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                )}
              >
                {category.name[isArabic ? 'ar' : 'en']}
              </button>
            ))}
          </div>

          {/* Size Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredSizes.map((size) => {
              const isSelected = selectedSize?.id === size.id;

              // Calculate preview dimensions (max 80px)
              const maxPreviewSize = 80;
              const ratio = size.width / size.height;
              let previewWidth, previewHeight;

              if (ratio > 1) {
                previewWidth = maxPreviewSize;
                previewHeight = maxPreviewSize / ratio;
              } else {
                previewHeight = maxPreviewSize;
                previewWidth = maxPreviewSize * ratio;
              }

              return (
                <button
                  key={size.id}
                  onClick={() => handleSizeSelect(size)}
                  className={cn(
                    'p-4 rounded-xl border-2 transition-all hover:shadow-md flex flex-col items-center gap-3',
                    isSelected
                      ? 'border-indigo-600 bg-indigo-50 ring-2 ring-indigo-600 ring-offset-2'
                      : 'border-slate-200 hover:border-indigo-300'
                  )}
                >
                  {/* Size Preview */}
                  <div
                    className={cn(
                      'bg-white border-2 rounded flex items-center justify-center',
                      isSelected ? 'border-indigo-400' : 'border-slate-300'
                    )}
                    style={{
                      width: previewWidth,
                      height: previewHeight,
                    }}
                  >
                    <Maximize2 className="w-4 h-4 text-slate-400" />
                  </div>

                  {/* Size Info */}
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1">
                      <span className={cn(
                        'text-sm font-medium',
                        isSelected ? 'text-indigo-700' : 'text-slate-700'
                      )}>
                        {size.name[isArabic ? 'ar' : 'en']}
                      </span>
                      {isSelected && (
                        <Check className="w-4 h-4 text-indigo-600" />
                      )}
                    </div>
                    <div className="text-xs text-slate-500 mt-1">
                      {size.width} x {size.height}
                    </div>
                    <div className="text-xs text-slate-400">
                      {size.aspectRatio}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Step 4: Select Template */}
      {step === 4 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <button
              onClick={() => setStep(3)}
              className="text-slate-600 hover:text-slate-900"
            >
              <ArrowLeft className="w-5 h-5 rtl:rotate-180" />
            </button>
            <h2 className="text-lg font-semibold text-slate-900">
              {selectedEventData?.name[locale]} ({selectedSize?.name[isArabic ? 'ar' : 'en']}) - {t('selectTemplate')}
            </h2>
          </div>

          {/* Template Selection */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
            {/* Blank Template */}
            <button
              className={cn(
                'aspect-[3/4] rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-2 transition-all relative',
                selectedTemplate === null
                  ? 'border-indigo-600 bg-indigo-50'
                  : 'border-slate-300 hover:border-indigo-400'
              )}
              onClick={() => handleTemplateSelect(null)}
            >
              <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center">
                <Plus className="w-6 h-6 text-slate-400" />
              </div>
              <span className="text-sm font-medium text-slate-600">
                {isArabic ? 'تصميم فارغ' : 'Blank Design'}
              </span>
              {selectedTemplate === null && (
                <div className="absolute top-2 end-2 w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
              )}
            </button>

            {/* Real Templates */}
            {eventTemplates.map((template) => (
              <TemplateCard
                key={template.id}
                template={template}
                locale={locale}
                isSelected={selectedTemplate === template.id}
                isPremiumUser={isPremiumUser}
                onSelect={() => handleTemplateSelect(template.id)}
              />
            ))}

            {/* No templates message */}
            {eventTemplates.length === 0 && (
              <div className="col-span-full py-8 text-center text-slate-500">
                <Maximize2 className="w-12 h-12 mx-auto mb-3 text-slate-300" />
                <p className="font-medium mb-1">
                  {isArabic ? 'لا توجد قوالب لهذا الحجم' : 'No templates for this size'}
                </p>
                <p className="text-sm">
                  {isArabic
                    ? 'يمكنك البدء بتصميم فارغ أو اختيار حجم آخر'
                    : 'Start with a blank design or choose a different size'}
                </p>
              </div>
            )}
          </div>

          {/* Continue Button */}
          <div className="flex justify-end">
            <Button
              onClick={handleContinueToEditor}
              icon={<ArrowRight className="w-4 h-4 rtl:rotate-180" />}
              iconPosition="right"
            >
              {isArabic ? 'متابعة للمحرر' : 'Continue to Editor'}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

interface TemplateCardProps {
  template: Template;
  locale: Locale;
  isSelected: boolean;
  isPremiumUser: boolean;
  onSelect: () => void;
}

function TemplateCard({ template, locale, isSelected, isPremiumUser, onSelect }: TemplateCardProps) {
  const isLocked = template.isPremium && !isPremiumUser;
  const isArabic = locale === 'ar';

  // Remove emojis from template name
  const cleanName = (name: string) => {
    return name.replace(/[\u{1F300}-\u{1F9FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]|[\u{1F600}-\u{1F64F}]|[\u{1F680}-\u{1F6FF}]|[\u{1F1E0}-\u{1F1FF}]/gu, '').trim();
  };

  return (
    <button
      className={cn(
        'relative aspect-[3/4] rounded-xl border-2 overflow-hidden transition-all hover:shadow-lg group',
        isSelected
          ? 'border-indigo-600 ring-2 ring-indigo-600 ring-offset-2'
          : 'border-slate-200 hover:border-indigo-400',
        isLocked && 'opacity-80'
      )}
      onClick={isLocked ? undefined : onSelect}
      disabled={isLocked}
    >
      {/* SVG Preview */}
      <div
        className="w-full h-full bg-white"
        dangerouslySetInnerHTML={{ __html: template.previewSvg }}
      />

      {/* Selection Check */}
      {isSelected && (
        <div className="absolute top-2 end-2 w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center z-10">
          <Check className="w-4 h-4 text-white" />
        </div>
      )}

      {/* Premium Badge */}
      {template.isPremium && (
        <div className="absolute top-2 start-2 px-2 py-1 bg-amber-500 text-white text-xs font-medium rounded-full flex items-center gap-1 z-10">
          <Crown className="w-3 h-3" />
          {isArabic ? 'مميز' : 'Premium'}
        </div>
      )}

      {/* Locked Overlay */}
      {isLocked && (
        <div className="absolute inset-0 bg-slate-900/50 flex items-center justify-center z-10">
          <div className="text-center text-white">
            <Crown className="w-8 h-8 mx-auto mb-2" />
            <p className="text-sm font-medium">
              {isArabic ? 'ترقية للمميز' : 'Upgrade to Premium'}
            </p>
          </div>
        </div>
      )}

      {/* Hover Overlay */}
      {!isLocked && !isSelected && (
        <div className="absolute inset-0 bg-indigo-600/0 group-hover:bg-indigo-600/10 transition-colors flex items-center justify-center">
          <span className="opacity-0 group-hover:opacity-100 text-indigo-600 font-medium text-sm transition-opacity bg-white px-3 py-1 rounded-full shadow">
            {isArabic ? 'اختيار' : 'Select'}
          </span>
        </div>
      )}

      {/* Template Name - No Emojis */}
      <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/60 to-transparent p-3">
        <p className="text-white text-sm font-medium truncate">
          {cleanName(template.name[locale as keyof typeof template.name])}
        </p>
      </div>
    </button>
  );
}

export default function NewInvitationPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
      </div>
    }>
      <NewInvitationContent />
    </Suspense>
  );
}
