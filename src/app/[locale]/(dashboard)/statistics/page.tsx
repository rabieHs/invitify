'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import {
  Eye,
  Users,
  Check,
  X,
  HelpCircle,
  MessageSquare,
  Mail,
  TrendingUp,
  Calendar,
  BarChart3,
} from 'lucide-react';
import {
  collection,
  query,
  where,
  getDocs,
  orderBy,
  limit,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';

interface InvitationStats {
  id: string;
  title: string;
  shortCode: string;
  views: number;
  accepted: number;
  declined: number;
  pending: number;
  messages: number;
  createdAt: Date;
}

interface TotalStats {
  totalInvitations: number;
  totalViews: number;
  totalAccepted: number;
  totalDeclined: number;
  totalPending: number;
  totalMessages: number;
}

export default function StatisticsPage() {
  const params = useParams();
  const locale = params.locale as string;
  const t = useTranslations('stats');
  const { user } = useAuth();

  const [loading, setLoading] = useState(true);
  const [invitations, setInvitations] = useState<InvitationStats[]>([]);
  const [totals, setTotals] = useState<TotalStats>({
    totalInvitations: 0,
    totalViews: 0,
    totalAccepted: 0,
    totalDeclined: 0,
    totalPending: 0,
    totalMessages: 0,
  });
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d' | 'all'>('30d');

  useEffect(() => {
    if (user) {
      fetchStatistics();
    }
  }, [user, timeRange]);

  const fetchStatistics = async () => {
    if (!user) return;

    try {
      setLoading(true);

      let startDate: Date | null = null;
      if (timeRange !== 'all') {
        startDate = new Date();
        const days = timeRange === '7d' ? 7 : timeRange === '30d' ? 30 : 90;
        startDate.setDate(startDate.getDate() - days);
      }

      // Fetch invitations
      let invitationsQuery = query(
        collection(db, 'invitations'),
        where('userId', '==', user.uid),
        orderBy('createdAt', 'desc')
      );

      const snapshot = await getDocs(invitationsQuery);

      const invitationsData: InvitationStats[] = [];
      let totalStats: TotalStats = {
        totalInvitations: 0,
        totalViews: 0,
        totalAccepted: 0,
        totalDeclined: 0,
        totalPending: 0,
        totalMessages: 0,
      };

      snapshot.forEach((doc) => {
        const data = doc.data();
        const createdAt = data.createdAt?.toDate() || new Date();

        // Filter by time range
        if (startDate && createdAt < startDate) return;

        const invitationStats: InvitationStats = {
          id: doc.id,
          title: data.title,
          shortCode: data.shortCode,
          views: data.stats?.views || 0,
          accepted: data.stats?.accepted || 0,
          declined: data.stats?.declined || 0,
          pending: data.stats?.pending || 0,
          messages: data.stats?.messagesReceived || 0,
          createdAt,
        };

        invitationsData.push(invitationStats);

        totalStats.totalInvitations++;
        totalStats.totalViews += invitationStats.views;
        totalStats.totalAccepted += invitationStats.accepted;
        totalStats.totalDeclined += invitationStats.declined;
        totalStats.totalPending += invitationStats.pending;
        totalStats.totalMessages += invitationStats.messages;
      });

      setInvitations(invitationsData);
      setTotals(totalStats);
    } catch (error) {
      console.error('Error fetching statistics:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      label: locale === 'ar' ? 'إجمالي الدعوات' : 'Total Invitations',
      value: totals.totalInvitations,
      icon: Mail,
      color: 'bg-indigo-100 text-indigo-600',
      bgGradient: 'from-indigo-500 to-purple-500',
    },
    {
      label: t('views'),
      value: totals.totalViews,
      icon: Eye,
      color: 'bg-blue-100 text-blue-600',
      bgGradient: 'from-blue-500 to-cyan-500',
    },
    {
      label: t('accepted'),
      value: totals.totalAccepted,
      icon: Check,
      color: 'bg-green-100 text-green-600',
      bgGradient: 'from-green-500 to-emerald-500',
    },
    {
      label: t('declined'),
      value: totals.totalDeclined,
      icon: X,
      color: 'bg-red-100 text-red-600',
      bgGradient: 'from-red-500 to-rose-500',
    },
    {
      label: t('pending'),
      value: totals.totalPending,
      icon: HelpCircle,
      color: 'bg-amber-100 text-amber-600',
      bgGradient: 'from-amber-500 to-orange-500',
    },
    {
      label: t('messages'),
      value: totals.totalMessages,
      icon: MessageSquare,
      color: 'bg-purple-100 text-purple-600',
      bgGradient: 'from-purple-500 to-pink-500',
    },
  ];

  const timeRangeOptions = [
    { value: '7d', label: locale === 'ar' ? '7 أيام' : '7 days' },
    { value: '30d', label: locale === 'ar' ? '30 يوم' : '30 days' },
    { value: '90d', label: locale === 'ar' ? '90 يوم' : '90 days' },
    { value: 'all', label: locale === 'ar' ? 'الكل' : 'All time' },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{t('title')}</h1>
          <p className="text-slate-500">
            {locale === 'ar'
              ? 'تتبع أداء دعواتك'
              : 'Track your invitations performance'}
          </p>
        </div>
        <div className="flex items-center gap-2 bg-slate-100 rounded-lg p-1">
          {timeRangeOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => setTimeRange(option.value as typeof timeRange)}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                timeRange === option.value
                  ? 'bg-white shadow text-indigo-600'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {statCards.map((stat, index) => (
          <div
            key={index}
            className="card p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className={`p-2 rounded-lg ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
            <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
            <p className="text-sm text-slate-500 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Response Rate */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-indigo-600" />
            {locale === 'ar' ? 'معدل الاستجابة' : 'Response Rate'}
          </h3>
          {totals.totalViews > 0 ? (
            <div className="space-y-4">
              {/* Accepted */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-slate-600 flex items-center gap-1">
                    <Check className="w-4 h-4 text-green-600" />
                    {t('accepted')}
                  </span>
                  <span className="text-sm font-medium text-slate-900">
                    {Math.round((totals.totalAccepted / totals.totalViews) * 100)}%
                  </span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div
                    className="bg-green-500 h-2 rounded-full"
                    style={{
                      width: `${(totals.totalAccepted / totals.totalViews) * 100}%`,
                    }}
                  />
                </div>
              </div>

              {/* Declined */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-slate-600 flex items-center gap-1">
                    <X className="w-4 h-4 text-red-600" />
                    {t('declined')}
                  </span>
                  <span className="text-sm font-medium text-slate-900">
                    {Math.round((totals.totalDeclined / totals.totalViews) * 100)}%
                  </span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div
                    className="bg-red-500 h-2 rounded-full"
                    style={{
                      width: `${(totals.totalDeclined / totals.totalViews) * 100}%`,
                    }}
                  />
                </div>
              </div>

              {/* Pending */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-slate-600 flex items-center gap-1">
                    <HelpCircle className="w-4 h-4 text-amber-600" />
                    {t('pending')}
                  </span>
                  <span className="text-sm font-medium text-slate-900">
                    {Math.round((totals.totalPending / totals.totalViews) * 100)}%
                  </span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div
                    className="bg-amber-500 h-2 rounded-full"
                    style={{
                      width: `${(totals.totalPending / totals.totalViews) * 100}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          ) : (
            <p className="text-slate-500 text-center py-8">
              {locale === 'ar' ? 'لا توجد بيانات بعد' : 'No data yet'}
            </p>
          )}
        </div>

        {/* Top Performing */}
        <div className="card p-6">
          <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-indigo-600" />
            {locale === 'ar' ? 'أفضل الدعوات أداءً' : 'Top Performing Invitations'}
          </h3>
          {invitations.length > 0 ? (
            <div className="space-y-3">
              {invitations
                .sort((a, b) => b.views - a.views)
                .slice(0, 5)
                .map((inv, index) => (
                  <div
                    key={inv.id}
                    className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg"
                  >
                    <span className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-sm font-medium">
                      {index + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-slate-900 truncate">
                        {inv.title}
                      </p>
                      <p className="text-xs text-slate-500">
                        {inv.createdAt.toLocaleDateString(
                          locale === 'ar' ? 'ar-SA' : 'en-US'
                        )}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <span className="flex items-center gap-1 text-blue-600">
                        <Eye className="w-4 h-4" />
                        {inv.views}
                      </span>
                      <span className="flex items-center gap-1 text-green-600">
                        <Check className="w-4 h-4" />
                        {inv.accepted}
                      </span>
                    </div>
                  </div>
                ))}
            </div>
          ) : (
            <p className="text-slate-500 text-center py-8">
              {locale === 'ar' ? 'لا توجد دعوات بعد' : 'No invitations yet'}
            </p>
          )}
        </div>
      </div>

      {/* All Invitations Table */}
      <div className="card">
        <div className="p-4 border-b border-slate-200">
          <h3 className="font-semibold text-slate-900">
            {locale === 'ar' ? 'جميع الدعوات' : 'All Invitations'}
          </h3>
        </div>
        {invitations.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-start p-4 text-sm font-medium text-slate-600">
                    {locale === 'ar' ? 'العنوان' : 'Title'}
                  </th>
                  <th className="text-center p-4 text-sm font-medium text-slate-600">
                    <Eye className="w-4 h-4 inline-block" />
                  </th>
                  <th className="text-center p-4 text-sm font-medium text-slate-600">
                    <Check className="w-4 h-4 inline-block text-green-600" />
                  </th>
                  <th className="text-center p-4 text-sm font-medium text-slate-600">
                    <X className="w-4 h-4 inline-block text-red-600" />
                  </th>
                  <th className="text-center p-4 text-sm font-medium text-slate-600">
                    <HelpCircle className="w-4 h-4 inline-block text-amber-600" />
                  </th>
                  <th className="text-center p-4 text-sm font-medium text-slate-600">
                    <MessageSquare className="w-4 h-4 inline-block text-purple-600" />
                  </th>
                  <th className="text-end p-4 text-sm font-medium text-slate-600">
                    <Calendar className="w-4 h-4 inline-block" />
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {invitations.map((inv) => (
                  <tr key={inv.id} className="hover:bg-slate-50">
                    <td className="p-4">
                      <a
                        href={`/${locale}/invitations/${inv.id}`}
                        className="font-medium text-slate-900 hover:text-indigo-600"
                      >
                        {inv.title}
                      </a>
                    </td>
                    <td className="p-4 text-center text-slate-600">
                      {inv.views}
                    </td>
                    <td className="p-4 text-center text-green-600 font-medium">
                      {inv.accepted}
                    </td>
                    <td className="p-4 text-center text-red-600 font-medium">
                      {inv.declined}
                    </td>
                    <td className="p-4 text-center text-amber-600 font-medium">
                      {inv.pending}
                    </td>
                    <td className="p-4 text-center text-purple-600 font-medium">
                      {inv.messages}
                    </td>
                    <td className="p-4 text-end text-sm text-slate-500">
                      {inv.createdAt.toLocaleDateString(
                        locale === 'ar' ? 'ar-SA' : 'en-US'
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-8 text-center">
            <BarChart3 className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500">
              {locale === 'ar'
                ? 'لا توجد دعوات لعرض إحصائياتها'
                : 'No invitations to show statistics'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
