'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import {
  Sparkles,
  LayoutDashboard,
  Mail,
  FileImage,
  Users,
  CreditCard,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Calendar,
  BarChart3,
  Package,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';

interface SidebarProps {
  locale: string;
  collapsed?: boolean;
  onToggle?: () => void;
}

export function Sidebar({ locale, collapsed = false, onToggle }: SidebarProps) {
  const pathname = usePathname();
  const t = useTranslations('nav');
  const tApp = useTranslations('app');
  const { signOut, userData } = useAuth();

  const menuItems = [
    { href: `/${locale}/dashboard`, icon: LayoutDashboard, label: t('dashboard') },
    { href: `/${locale}/invitations`, icon: Mail, label: t('invitations') },
    { href: `/${locale}/contacts`, icon: Users, label: t('contacts') },
    { href: `/${locale}/statistics`, icon: BarChart3, label: locale === 'ar' ? 'الإحصائيات' : 'Statistics' },
    { href: `/${locale}/packages`, icon: Package, label: locale === 'ar' ? 'الباقات' : 'Packages' },
  ];

  const bottomItems = [
    { href: `/${locale}/settings`, icon: Settings, label: t('settings') },
  ];

  const isActive = (href: string) => pathname === href;

  return (
    <aside
      className={cn(
        'fixed inset-y-0 start-0 z-40 flex flex-col bg-white border-e border-slate-200 transition-all duration-300',
        collapsed ? 'w-20' : 'w-64'
      )}
    >
      {/* Logo */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-slate-200">
        <Link href={`/${locale}`} className="flex items-center gap-2">
          <Sparkles className="w-8 h-8 text-indigo-600 flex-shrink-0" />
          {!collapsed && (
            <span className="text-xl font-bold text-slate-900">{tApp('name')}</span>
          )}
        </Link>
        <button
          onClick={onToggle}
          className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600"
        >
          {collapsed ? (
            <ChevronRight className="w-5 h-5" />
          ) : (
            <ChevronLeft className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors',
              isActive(item.href)
                ? 'bg-indigo-50 text-indigo-600'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            )}
          >
            <item.icon className="w-5 h-5 flex-shrink-0" />
            {!collapsed && <span className="font-medium">{item.label}</span>}
          </Link>
        ))}
      </nav>

      {/* Bottom Section */}
      <div className="p-4 border-t border-slate-200 space-y-1">
        {bottomItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors',
              isActive(item.href)
                ? 'bg-indigo-50 text-indigo-600'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            )}
          >
            <item.icon className="w-5 h-5 flex-shrink-0" />
            {!collapsed && <span className="font-medium">{item.label}</span>}
          </Link>
        ))}

        <button
          onClick={() => signOut()}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          {!collapsed && <span className="font-medium">{t('logout') || 'Logout'}</span>}
        </button>

        {/* User Info */}
        {!collapsed && userData && (
          <div className="mt-4 p-3 bg-slate-50 rounded-lg">
            <p className="text-sm font-medium text-slate-900 truncate">
              {userData.displayName}
            </p>
            <p className="text-xs text-slate-500 truncate">{userData.email}</p>
            <div className="mt-2">
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                {userData.role === 'free' ? 'Free' : userData.role}
              </span>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
