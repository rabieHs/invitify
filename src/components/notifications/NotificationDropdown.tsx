'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import {
  Bell,
  Check,
  CheckCheck,
  X,
  UserCheck,
  UserX,
  MessageSquare,
  Eye,
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { ar, enUS, fr, es } from 'date-fns/locale';
import { useNotifications } from '@/contexts/NotificationContext';
import type { Notification, NotificationType } from '@/types';

const getDateLocale = (locale: string) => {
  switch (locale) {
    case 'ar':
      return ar;
    case 'fr':
      return fr;
    case 'es':
      return es;
    default:
      return enUS;
  }
};

const getNotificationIcon = (type: NotificationType) => {
  switch (type) {
    case 'rsvp_accepted':
      return <UserCheck className="w-5 h-5 text-green-500" />;
    case 'rsvp_declined':
      return <UserX className="w-5 h-5 text-red-500" />;
    case 'new_message':
      return <MessageSquare className="w-5 h-5 text-blue-500" />;
    case 'invitation_view':
      return <Eye className="w-5 h-5 text-purple-500" />;
    default:
      return <Bell className="w-5 h-5 text-slate-500" />;
  }
};

const getNotificationBgColor = (type: NotificationType) => {
  switch (type) {
    case 'rsvp_accepted':
      return 'bg-green-50';
    case 'rsvp_declined':
      return 'bg-red-50';
    case 'new_message':
      return 'bg-blue-50';
    case 'invitation_view':
      return 'bg-purple-50';
    default:
      return 'bg-slate-50';
  }
};

export function NotificationDropdown() {
  const params = useParams();
  const router = useRouter();
  const locale = (params.locale as string) || 'ar';
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { notifications, unreadCount, loading, markAsRead, markAllAsRead } = useNotifications();
  const t = useTranslations('notifications');
  const tDashboard = useTranslations('dashboard');

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNotificationClick = async (notification: Notification) => {
    // Mark as read
    if (!notification.isRead) {
      await markAsRead(notification.id);
    }

    // Navigate to invitation details if available
    if (notification.invitationId) {
      router.push(`/${locale}/invitations/${notification.invitationId}`);
      setIsOpen(false);
    }
  };

  const formatTimeAgo = (timestamp: { toDate: () => Date } | Date) => {
    const date = timestamp instanceof Date ? timestamp : timestamp.toDate();
    return formatDistanceToNow(date, {
      addSuffix: true,
      locale: getDateLocale(locale),
    });
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Bell Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-lg hover:bg-slate-100 text-slate-600 transition-colors"
        aria-label={t('title')}
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-0.5 end-0.5 flex items-center justify-center min-w-[18px] h-[18px] px-1 text-xs font-bold text-white bg-red-500 rounded-full">
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute end-0 top-full mt-2 w-80 sm:w-96 bg-white rounded-xl shadow-lg border border-slate-200 z-50 overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
            <h3 className="font-semibold text-slate-900">{t('title')}</h3>
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="text-sm text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
              >
                <CheckCheck className="w-4 h-4" />
                {t('markAllRead')}
              </button>
            )}
          </div>

          {/* Notifications List */}
          <div className="max-h-96 overflow-y-auto">
            {loading ? (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-indigo-600"></div>
              </div>
            ) : notifications.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-slate-500">
                <Bell className="w-12 h-12 mb-2 text-slate-300" />
                <p>{t('noNotifications')}</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {notifications.map((notification) => (
                  <button
                    key={notification.id}
                    onClick={() => handleNotificationClick(notification)}
                    className={`w-full text-start px-4 py-3 hover:bg-slate-50 transition-colors ${
                      !notification.isRead ? 'bg-indigo-50/50' : ''
                    }`}
                  >
                    <div className="flex gap-3">
                      {/* Icon */}
                      <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${getNotificationBgColor(notification.type)}`}>
                        {getNotificationIcon(notification.type)}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm ${!notification.isRead ? 'font-semibold text-slate-900' : 'text-slate-700'}`}>
                          {notification.title}
                        </p>
                        <p className="text-sm text-slate-500 line-clamp-2">
                          {notification.message}
                        </p>
                        <p className="text-xs text-slate-400 mt-1">
                          {formatTimeAgo(notification.createdAt)}
                        </p>
                      </div>

                      {/* Unread indicator */}
                      {!notification.isRead && (
                        <div className="flex-shrink-0">
                          <span className="w-2 h-2 bg-indigo-600 rounded-full block" />
                        </div>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
