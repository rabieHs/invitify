'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import {
  Plus,
  Search,
  Filter,
  MoreVertical,
  Eye,
  Edit,
  Trash2,
  Share2,
  Copy,
  Mail,
} from 'lucide-react';
import { collection, query, where, orderBy, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/Button';
import { CanvasPreview } from '@/components/ui/CanvasPreview';
import { Invitation } from '@/types';
import { cn } from '@/lib/utils';

export default function InvitationsPage() {
  const params = useParams();
  const locale = params.locale as string;
  const t = useTranslations('invitation');
  const tCommon = useTranslations('common');
  const { user } = useAuth();
  const [invitations, setInvitations] = useState<Invitation[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  useEffect(() => {
    const fetchInvitations = async () => {
      if (!user) return;

      try {
        const invitationsRef = collection(db, 'invitations');
        const q = query(
          invitationsRef,
          where('userId', '==', user.uid),
          orderBy('createdAt', 'desc')
        );
        const snapshot = await getDocs(q);
        const invitationsData = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as Invitation[];
        setInvitations(invitationsData);
      } catch (error) {
        console.error('Error fetching invitations:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchInvitations();
  }, [user]);

  const filteredInvitations = invitations.filter((inv) => {
    const matchesSearch = inv.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'all' || inv.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      draft: 'bg-slate-100 text-slate-700',
      published: 'bg-green-100 text-green-700',
      expired: 'bg-amber-100 text-amber-700',
      cancelled: 'bg-red-100 text-red-700',
    };
    const labels: Record<string, string> = {
      draft: locale === 'ar' ? 'مسودة' : 'Draft',
      published: locale === 'ar' ? 'منشور' : 'Published',
      expired: locale === 'ar' ? 'منتهي' : 'Expired',
      cancelled: locale === 'ar' ? 'ملغي' : 'Cancelled',
    };
    return (
      <span className={cn('badge', styles[status] || styles.draft)}>
        {labels[status] || status}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{t('myInvitations')}</h1>
          <p className="text-slate-500">
            {locale === 'ar'
              ? `${invitations.length} دعوة`
              : `${invitations.length} invitation${invitations.length !== 1 ? 's' : ''}`}
          </p>
        </div>
        <Link href={`/${locale}/invitations/new`}>
          <Button icon={<Plus className="w-4 h-4" />}>{t('newInvitation')}</Button>
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder={tCommon('search')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full ps-10 pe-4 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400" />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
          >
            <option value="all">{tCommon('all')}</option>
            <option value="draft">{locale === 'ar' ? 'مسودة' : 'Draft'}</option>
            <option value="published">{locale === 'ar' ? 'منشور' : 'Published'}</option>
            <option value="expired">{locale === 'ar' ? 'منتهي' : 'Expired'}</option>
          </select>
        </div>
      </div>

      {/* Invitations Grid */}
      {filteredInvitations.length === 0 ? (
        <div className="card p-12 text-center">
          <Mail className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-slate-900 mb-2">
            {invitations.length === 0
              ? locale === 'ar'
                ? 'لا توجد دعوات بعد'
                : 'No invitations yet'
              : locale === 'ar'
              ? 'لا توجد نتائج'
              : 'No results found'}
          </h3>
          <p className="text-slate-500 mb-6">
            {invitations.length === 0
              ? locale === 'ar'
                ? 'ابدأ بإنشاء أول دعوة لك الآن'
                : 'Start by creating your first invitation now'
              : locale === 'ar'
              ? 'جرب تغيير معايير البحث'
              : 'Try changing your search criteria'}
          </p>
          {invitations.length === 0 && (
            <Link href={`/${locale}/invitations/new`}>
              <Button icon={<Plus className="w-4 h-4" />}>{t('create')}</Button>
            </Link>
          )}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredInvitations.map((invitation) => (
            <div key={invitation.id} className="card card-hover overflow-hidden">
              {/* Preview */}
              <div className="aspect-[4/3] bg-slate-50 relative">
                <CanvasPreview
                  designData={invitation.designData}
                  className="absolute inset-0"
                  maxWidth={400}
                  maxHeight={300}
                />
                {/* Status Badge */}
                <div className="absolute top-3 end-3 z-10">
                  {getStatusBadge(invitation.status)}
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="font-semibold text-slate-900 mb-1 truncate">
                  {invitation.title}
                </h3>
                <p className="text-sm text-slate-500 mb-3">
                  {invitation.eventDetails?.date
                    ? (() => {
                        const dateValue = invitation.eventDetails.date;
                        if (typeof dateValue === 'string') {
                          return new Date(dateValue).toLocaleDateString(locale);
                        }
                        if (dateValue instanceof Date) {
                          return dateValue.toLocaleDateString(locale);
                        }
                        // Firestore Timestamp
                        if (dateValue && typeof dateValue === 'object' && 'toDate' in dateValue) {
                          return (dateValue as { toDate: () => Date }).toDate().toLocaleDateString(locale);
                        }
                        return locale === 'ar' ? 'بدون تاريخ' : 'No date set';
                      })()
                    : locale === 'ar'
                    ? 'بدون تاريخ'
                    : 'No date set'}
                </p>

                {/* Stats */}
                <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                  <span className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    {invitation.stats?.views || 0}
                  </span>
                  <span className="flex items-center gap-1 text-green-600">
                    ✓ {invitation.stats?.accepted || 0}
                  </span>
                  <span className="flex items-center gap-1 text-red-600">
                    ✗ {invitation.stats?.declined || 0}
                  </span>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  <Link
                    href={`/${locale}/invitations/${invitation.id}`}
                    className="flex-1"
                  >
                    <Button variant="secondary" size="sm" className="w-full">
                      <Eye className="w-4 h-4" />
                      {locale === 'ar' ? 'عرض' : 'View'}
                    </Button>
                  </Link>
                  <Link href={`/${locale}/editor?edit=${invitation.id}`}>
                    <Button variant="ghost" size="sm">
                      <Edit className="w-4 h-4" />
                    </Button>
                  </Link>
                  <Button variant="ghost" size="sm">
                    <Share2 className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
