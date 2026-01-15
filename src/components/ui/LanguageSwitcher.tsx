'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Globe, ChevronDown } from 'lucide-react';
import { localeNames, Locale } from '@/i18n/config';
import { cn } from '@/lib/utils';

interface LanguageSwitcherProps {
  locale: string;
  variant?: 'default' | 'compact';
  className?: string;
}

export function LanguageSwitcher({ locale, variant = 'default', className }: LanguageSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);

  const currentLocaleName = localeNames[locale as Locale] || locale;

  return (
    <div className={cn('relative', className)}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'flex items-center gap-1.5 rounded-lg transition-colors',
          variant === 'compact'
            ? 'p-2 hover:bg-slate-100 text-slate-600'
            : 'px-3 py-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100'
        )}
      >
        <Globe className="w-4 h-4" />
        {variant === 'default' && (
          <>
            <span className="text-sm font-medium">{currentLocaleName}</span>
            <ChevronDown className={cn('w-3 h-3 transition-transform', isOpen && 'rotate-180')} />
          </>
        )}
      </button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />

          {/* Dropdown */}
          <div className="absolute end-0 mt-2 w-40 bg-white rounded-lg shadow-lg border border-slate-200 py-1 z-50">
            {Object.entries(localeNames).map(([code, name]) => (
              <Link
                key={code}
                href={`/${code}`}
                onClick={() => setIsOpen(false)}
                className={cn(
                  'block px-4 py-2 text-sm hover:bg-slate-50 transition-colors',
                  code === locale
                    ? 'text-indigo-600 bg-indigo-50 font-medium'
                    : 'text-slate-700'
                )}
              >
                {name}
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
