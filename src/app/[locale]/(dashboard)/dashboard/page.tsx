'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import {
  Mail,
  Users,
  Eye,
  MessageSquare,
  TrendingUp,
  Plus,
  ArrowRight,
  Edit,
  ExternalLink,
  Church,
  Cake,
  GraduationCap,
  Mic2,
} from 'lucide-react';
import { collection, query, where, orderBy, limit, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/Button';

interface Invitation {
  id: string;
  title: string;
  status: string;
  shortCode: string;
  createdAt: { toDate: () => Date } | null;
  stats: {
    views: number;
    accepted: number;
    declined: number;
  };
}

export default function DashboardPage() {
  const params = useParams();
  const locale = params.locale as string;
  const t = useTranslations('stats');
  const tInvitation = useTranslations('invitation');
  const { user, userData } = useAuth();
  const [recentInvitations, setRecentInvitations] = useState<Invitation[]>([]);
  const [loadingInvitations, setLoadingInvitations] = useState(true);

  // Fetch recent invitations
  useEffect(() => {
    const fetchRecentInvitations = async () => {
      if (!user) {
        setLoadingInvitations(false);
        return;
      }

      try {
        const q = query(
          collection(db, 'invitations'),
          where('userId', '==', user.uid),
          orderBy('createdAt', 'desc'),
          limit(4)
        );

        const querySnapshot = await getDocs(q);
        const invitations: Invitation[] = [];
        querySnapshot.forEach((doc) => {
          const data = doc.data();
          invitations.push({
            id: doc.id,
            title: data.title,
            status: data.status,
            shortCode: data.shortCode,
            createdAt: data.createdAt,
            stats: data.stats || { views: 0, accepted: 0, declined: 0 },
          });
        });
        setRecentInvitations(invitations);
      } catch (error) {
        console.error('Error fetching invitations:', error);
      } finally {
        setLoadingInvitations(false);
      }
    };

    fetchRecentInvitations();
  }, [user]);

  const stats = [
    {
      label: locale === 'ar' ? 'الدعوات المنشأة' : 'Invitations Created',
      value: userData?.stats?.invitationsCreated || 0,
      icon: Mail,
      color: 'bg-indigo-100 text-indigo-600',
    },
    {
      label: locale === 'ar' ? 'الدعوات المرسلة' : 'Invitations Sent',
      value: userData?.stats?.invitationsSent || 0,
      icon: TrendingUp,
      color: 'bg-green-100 text-green-600',
    },
    {
      label: t('responses'),
      value: userData?.stats?.totalResponses || 0,
      icon: Users,
      color: 'bg-amber-100 text-amber-600',
    },
    {
      label: t('views'),
      value: 0,
      icon: Eye,
      color: 'bg-purple-100 text-purple-600',
    },
  ];

  const quickActions = [
    {
      title: locale === 'ar' ? 'إنشاء دعوة زفاف' : 'Create Wedding Invitation',
      href: `/${locale}/invitations/new?category=social&event=wedding`,
      color: 'from-pink-500 to-rose-500',
      icon: Church,
      iconBg: 'bg-pink-100',
    },
    {
      title: locale === 'ar' ? 'دعوة عيد ميلاد' : 'Birthday Invitation',
      href: `/${locale}/invitations/new?category=social&event=birthday`,
      color: 'from-amber-500 to-orange-500',
      icon: Cake,
      iconBg: 'bg-amber-100',
    },
    {
      title: locale === 'ar' ? 'دعوة تخرج' : 'Graduation Invitation',
      href: `/${locale}/invitations/new?category=educational&event=graduation`,
      color: 'from-blue-500 to-indigo-500',
      icon: GraduationCap,
      iconBg: 'bg-blue-100',
    },
    {
      title: locale === 'ar' ? 'دعوة مؤتمر' : 'Conference Invitation',
      href: `/${locale}/invitations/new?category=professional&event=conference`,
      color: 'from-emerald-500 to-teal-500',
      icon: Mic2,
      iconBg: 'bg-emerald-100',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">
          {locale === 'ar' ? `مرحباً ${userData?.displayName || ''}!` : `Welcome ${userData?.displayName || ''}!`}
        </h1>
        <p className="text-white/80 mb-4">
          {locale === 'ar'
            ? 'ابدأ بإنشاء دعوتك الأولى أو استكشف القوالب الجاهزة'
            : 'Start by creating your first invitation or explore ready templates'}
        </p>
        <Link href={`/${locale}/invitations/new`}>
          <Button variant="secondary" icon={<Plus className="w-4 h-4" />}>
            {tInvitation('create')}
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="card p-4">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                <p className="text-sm text-slate-500">{stat.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-900">
            {locale === 'ar' ? 'إنشاء سريع' : 'Quick Create'}
          </h2>
          <Link
            href={`/${locale}/templates`}
            className="text-sm text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
          >
            {locale === 'ar' ? 'عرض الكل' : 'View All'}
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, index) => (
            <Link
              key={index}
              href={action.href}
              className="group relative overflow-hidden rounded-xl p-4 bg-white border border-slate-200 hover:border-transparent hover:shadow-lg transition-all"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${action.color} opacity-0 group-hover:opacity-100 transition-opacity`}
              />
              <div className="relative">
                <div className={`w-10 h-10 rounded-lg ${action.iconBg} flex items-center justify-center mb-2 group-hover:bg-white/20 transition-colors`}>
                  <action.icon className="w-5 h-5 text-slate-700 group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-medium text-slate-900 group-hover:text-white transition-colors">
                  {action.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Invitations */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-900">
            {locale === 'ar' ? 'أحدث الدعوات' : 'Recent Invitations'}
          </h2>
          <Link
            href={`/${locale}/invitations`}
            className="text-sm text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
          >
            {locale === 'ar' ? 'عرض الكل' : 'View All'}
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </Link>
        </div>
        {loadingInvitations ? (
          <div className="card p-8 text-center">
            <div className="animate-spin w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full mx-auto" />
            <p className="text-slate-500 mt-4">{locale === 'ar' ? 'جاري التحميل...' : 'Loading...'}</p>
          </div>
        ) : recentInvitations.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recentInvitations.map((invitation) => (
              <div key={invitation.id} className="card p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-slate-900 truncate">{invitation.title}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full ${
                          invitation.status === 'published'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-amber-100 text-amber-700'
                        }`}
                      >
                        {invitation.status === 'published'
                          ? (locale === 'ar' ? 'منشور' : 'Published')
                          : (locale === 'ar' ? 'مسودة' : 'Draft')}
                      </span>
                      <span className="text-xs text-slate-400">
                        {invitation.createdAt?.toDate?.()
                          ? new Date(invitation.createdAt.toDate()).toLocaleDateString(locale === 'ar' ? 'ar-SA' : 'en-US')
                          : ''}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 mt-2 text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <Eye className="w-3 h-3" />
                        {invitation.stats?.views || 0}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {(invitation.stats?.accepted || 0) + (invitation.stats?.declined || 0)}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Link
                      href={`/${locale}/editor?edit=${invitation.id}`}
                      className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                      title={locale === 'ar' ? 'تعديل' : 'Edit'}
                    >
                      <Edit className="w-4 h-4 text-slate-500" />
                    </Link>
                    <Link
                      href={`/${locale}/invitations/${invitation.id}`}
                      className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                      title={locale === 'ar' ? 'عرض' : 'View'}
                    >
                      <ExternalLink className="w-4 h-4 text-slate-500" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="card p-8 text-center">
            <Mail className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-900 mb-2">
              {locale === 'ar' ? 'لا توجد دعوات بعد' : 'No invitations yet'}
            </h3>
            <p className="text-slate-500 mb-4">
              {locale === 'ar'
                ? 'ابدأ بإنشاء أول دعوة لك'
                : 'Start by creating your first invitation'}
            </p>
            <Link href={`/${locale}/invitations/new`}>
              <Button icon={<Plus className="w-4 h-4" />}>{tInvitation('create')}</Button>
            </Link>
          </div>
        )}
      </div>

      {/* Messages Section (Placeholder) */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-900">
            {locale === 'ar' ? 'أحدث الرسائل' : 'Recent Messages'}
          </h2>
        </div>
        <div className="card p-8 text-center">
          <MessageSquare className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-slate-900 mb-2">
            {locale === 'ar' ? 'لا توجد رسائل بعد' : 'No messages yet'}
          </h3>
          <p className="text-slate-500">
            {locale === 'ar'
              ? 'ستظهر هنا الرسائل والتهاني من ضيوفك'
              : 'Messages and wishes from your guests will appear here'}
          </p>
        </div>
      </div>
    </div>
  );
}
