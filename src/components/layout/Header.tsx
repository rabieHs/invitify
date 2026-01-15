'use client';

import React from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import {
  Plus,
  Search,
  Menu,
  Globe,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import { localeNames, Locale } from '@/i18n/config';
import { NotificationDropdown } from '@/components/notifications/NotificationDropdown';

interface HeaderProps {
  locale: string;
  onMenuClick?: () => void;
  showMenuButton?: boolean;
}

export function Header({ locale, onMenuClick, showMenuButton = false }: HeaderProps) {
  const t = useTranslations('common');
  const tInvitation = useTranslations('invitation');
  const { userData } = useAuth();
  const [showLangMenu, setShowLangMenu] = React.useState(false);

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-6">
      <div className="flex items-center gap-4">
        {showMenuButton && (
          <button
            onClick={onMenuClick}
            className="p-2 rounded-lg hover:bg-slate-100 lg:hidden"
          >
            <Menu className="w-5 h-5 text-slate-600" />
          </button>
        )}

        {/* Search */}
        <div className="hidden md:flex items-center">
          <div className="relative">
            <Search className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder={t('search')}
              className="w-64 ps-9 pe-4 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Create Button */}
        <Link
          href={`/${locale}/invitations/new`}
          className="btn btn-primary btn-sm"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">{tInvitation('create')}</span>
        </Link>

        {/* Language Switcher */}
        <div className="relative">
          <button
            onClick={() => setShowLangMenu(!showLangMenu)}
            className="p-2 rounded-lg hover:bg-slate-100 text-slate-600"
          >
            <Globe className="w-5 h-5" />
          </button>

          {showLangMenu && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setShowLangMenu(false)}
              />
              <div className="absolute end-0 mt-2 w-40 bg-white rounded-lg shadow-lg border border-slate-200 py-1 z-50">
                {Object.entries(localeNames).map(([code, name]) => (
                  <Link
                    key={code}
                    href={`/${code}/dashboard`}
                    onClick={() => setShowLangMenu(false)}
                    className={cn(
                      'block px-4 py-2 text-sm hover:bg-slate-50',
                      code === locale
                        ? 'text-indigo-600 bg-indigo-50'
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

        {/* Notifications */}
        <NotificationDropdown />

        {/* User Avatar */}
        <Link
          href={`/${locale}/settings`}
          className="flex items-center gap-2"
        >
          {userData?.photoURL ? (
            <img
              src={userData.photoURL}
              alt={userData.displayName}
              className="w-8 h-8 rounded-full object-cover"
            />
          ) : (
            <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 text-sm font-medium">
              {userData?.displayName ? getInitials(userData.displayName) : '?'}
            </div>
          )}
        </Link>
      </div>
    </header>
  );
}
