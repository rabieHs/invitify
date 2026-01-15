'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import {
  ArrowLeft,
  Edit,
  Trash2,
  Share2,
  Eye,
  Users,
  MessageSquare,
  Check,
  X,
  HelpCircle,
  Calendar,
  Clock,
  MapPin,
  Copy,
  ExternalLink,
  QrCode,
  UserCheck,
  UserX,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import {
  doc,
  getDoc,
  deleteDoc,
  updateDoc,
  collection,
  query,
  where,
  getDocs,
  orderBy,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/Button';
import { CanvasPreview } from '@/components/ui/CanvasPreview';
import { ShareDialog } from '@/components/sharing/ShareDialog';
import { SendToContactsDialog } from '@/components/sharing/SendToContactsDialog';
import { getInvitationUrl } from '@/lib/url';
import toast from 'react-hot-toast';

interface Invitation {
  id: string;
  title: string;
  categoryId: string;
  eventTypeId: string;
  designData: string;
  shortCode: string;
  shareUrl: string;
  status: 'draft' | 'published';
  eventDetails: {
    date: string | null;
    time?: string;
    venue: string;
    address: string;
    locationLink?: string;
  };
  welcomeMessage?: string;
  stats: {
    views: number;
    accepted: number;
    declined: number;
    pending: number;
    messagesReceived: number;
  };
  settings: {
    allowRSVP: boolean;
    allowMessages: boolean;
    showGuestCount: boolean;
  };
  createdAt: Date;
}

interface RSVPResponse {
  id: string;
  guestName: string;
  status: 'accepted' | 'declined' | 'maybe';
  guestCount: number;
  message?: string;
  createdAt: Date;
}

interface Message {
  id: string;
  senderName: string;
  message: string;
  createdAt: Date;
}

interface GuestInvite {
  id: string;
  contactId: string;
  contactName: string;
  contactEmail: string | null;
  contactPhone: string | null;
  guestCode: string;
  status: 'pending' | 'accepted' | 'declined' | 'maybe';
  sentAt: Date;
}

export default function InvitationDetailPage() {
  const params = useParams();
  const router = useRouter();
  const locale = params.locale as string;
  const invitationId = params.id as string;
  const t = useTranslations('stats');
  const { user } = useAuth();

  const [invitation, setInvitation] = useState<Invitation | null>(null);
  const [responses, setResponses] = useState<RSVPResponse[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [guestInvites, setGuestInvites] = useState<GuestInvite[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'responses' | 'messages' | 'guests'>('responses');
  const [selectedGuestQR, setSelectedGuestQR] = useState<GuestInvite | null>(null);
  const [showShareDialog, setShowShareDialog] = useState(false);
  const [showSendToContacts, setShowSendToContacts] = useState(false);
  const [showEventDetailsDialog, setShowEventDetailsDialog] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [savingDetails, setSavingDetails] = useState(false);
  const [eventDetailsForm, setEventDetailsForm] = useState({
    date: '',
    time: '',
    venue: '',
    address: '',
    locationLink: '',
    welcomeMessage: '',
  });

  const fetchInvitation = useCallback(async () => {
    if (!user) return;

    try {
      const docRef = doc(db, 'invitations', invitationId);
      const docSnap = await getDoc(docRef);

      if (!docSnap.exists()) {
        toast.error(locale === 'ar' ? 'الدعوة غير موجودة' : 'Invitation not found');
        router.push(`/${locale}/invitations`);
        return;
      }

      const data = docSnap.data();

      if (data.userId !== user.uid) {
        toast.error(locale === 'ar' ? 'غير مصرح' : 'Unauthorized');
        router.push(`/${locale}/invitations`);
        return;
      }

      setInvitation({
        id: docSnap.id,
        ...data,
        createdAt: data.createdAt?.toDate() || new Date(),
      } as Invitation);

      // Fetch responses
      const responsesQuery = query(
        collection(db, 'rsvpResponses'),
        where('invitationId', '==', invitationId),
        orderBy('createdAt', 'desc')
      );
      const responsesSnap = await getDocs(responsesQuery);
      setResponses(
        responsesSnap.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
          createdAt: doc.data().createdAt?.toDate() || new Date(),
        })) as RSVPResponse[]
      );

      // Fetch messages
      const messagesQuery = query(
        collection(db, 'invitationMessages'),
        where('invitationId', '==', invitationId),
        orderBy('createdAt', 'desc')
      );
      const messagesSnap = await getDocs(messagesQuery);
      setMessages(
        messagesSnap.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
          createdAt: doc.data().createdAt?.toDate() || new Date(),
        })) as Message[]
      );

      // Fetch guest invites
      const guestsQuery = query(
        collection(db, 'invitationGuests'),
        where('invitationId', '==', invitationId),
        orderBy('sentAt', 'desc')
      );
      const guestsSnap = await getDocs(guestsQuery);
      setGuestInvites(
        guestsSnap.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
          sentAt: doc.data().sentAt?.toDate() || new Date(),
        })) as GuestInvite[]
      );
    } catch (error) {
      console.error('Error fetching invitation:', error);
      toast.error(locale === 'ar' ? 'حدث خطأ' : 'An error occurred');
    } finally {
      setLoading(false);
    }
  }, [user, invitationId, locale, router]);

  useEffect(() => {
    if (user) {
      fetchInvitation();
    }
  }, [user, fetchInvitation]);


  const handleDelete = async () => {
    if (!confirm(locale === 'ar' ? 'هل أنت متأكد من حذف هذه الدعوة؟' : 'Are you sure you want to delete this invitation?')) {
      return;
    }

    setDeleting(true);
    try {
      await deleteDoc(doc(db, 'invitations', invitationId));
      toast.success(locale === 'ar' ? 'تم حذف الدعوة' : 'Invitation deleted');
      router.push(`/${locale}/invitations`);
    } catch (error) {
      console.error('Error deleting invitation:', error);
      toast.error(locale === 'ar' ? 'حدث خطأ' : 'An error occurred');
    } finally {
      setDeleting(false);
    }
  };

  const handleCopyLink = async () => {
    if (!invitation) return;
    try {
      await navigator.clipboard.writeText(invitation.shareUrl);
      toast.success(locale === 'ar' ? 'تم نسخ الرابط' : 'Link copied');
    } catch {
      toast.error(locale === 'ar' ? 'فشل نسخ الرابط' : 'Failed to copy link');
    }
  };

  const openEventDetailsDialog = () => {
    if (invitation) {
      setEventDetailsForm({
        date: invitation.eventDetails.date || '',
        time: invitation.eventDetails.time || '',
        venue: invitation.eventDetails.venue || '',
        address: invitation.eventDetails.address || '',
        locationLink: invitation.eventDetails.locationLink || '',
        welcomeMessage: invitation.welcomeMessage || '',
      });
      setShowEventDetailsDialog(true);
    }
  };

  const handleSaveEventDetails = async () => {
    if (!invitation) return;

    setSavingDetails(true);
    try {
      await updateDoc(doc(db, 'invitations', invitationId), {
        'eventDetails.date': eventDetailsForm.date || null,
        'eventDetails.time': eventDetailsForm.time || '',
        'eventDetails.venue': eventDetailsForm.venue,
        'eventDetails.address': eventDetailsForm.address,
        'eventDetails.locationLink': eventDetailsForm.locationLink,
        welcomeMessage: eventDetailsForm.welcomeMessage,
      });

      // Update local state
      setInvitation({
        ...invitation,
        eventDetails: {
          ...invitation.eventDetails,
          date: eventDetailsForm.date || null,
          time: eventDetailsForm.time,
          venue: eventDetailsForm.venue,
          address: eventDetailsForm.address,
          locationLink: eventDetailsForm.locationLink,
        },
        welcomeMessage: eventDetailsForm.welcomeMessage,
      });

      toast.success(locale === 'ar' ? 'تم حفظ التفاصيل' : 'Details saved');
      setShowEventDetailsDialog(false);
    } catch (error) {
      console.error('Error saving event details:', error);
      toast.error(locale === 'ar' ? 'حدث خطأ' : 'An error occurred');
    } finally {
      setSavingDetails(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!invitation) {
    return null;
  }

  const stats = [
    {
      label: t('views'),
      value: invitation.stats.views,
      icon: Eye,
      color: 'bg-blue-100 text-blue-600',
    },
    {
      label: t('accepted'),
      value: invitation.stats.accepted,
      icon: Check,
      color: 'bg-green-100 text-green-600',
    },
    {
      label: t('declined'),
      value: invitation.stats.declined,
      icon: X,
      color: 'bg-red-100 text-red-600',
    },
    {
      label: t('pending'),
      value: invitation.stats.pending,
      icon: HelpCircle,
      color: 'bg-amber-100 text-amber-600',
    },
    {
      label: t('messages'),
      value: invitation.stats.messagesReceived,
      icon: MessageSquare,
      color: 'bg-purple-100 text-purple-600',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            href={`/${locale}/invitations`}
            className="p-2 hover:bg-slate-100 rounded-lg"
          >
            <ArrowLeft className="w-5 h-5 text-slate-600 rtl:rotate-180" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{invitation.title}</h1>
            <div className="flex items-center gap-2 mt-1">
              <span
                className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                  invitation.status === 'published'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-amber-100 text-amber-700'
                }`}
              >
                {invitation.status === 'published'
                  ? locale === 'ar' ? 'منشور' : 'Published'
                  : locale === 'ar' ? 'مسودة' : 'Draft'}
              </span>
              {invitation.eventDetails.date && (
                <span className="text-sm text-slate-500 flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {new Date(invitation.eventDetails.date).toLocaleDateString(
                    locale === 'ar' ? 'ar-SA' : 'en-US'
                  )}
                </span>
              )}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            icon={<Trash2 className="w-4 h-4" />}
            onClick={handleDelete}
            loading={deleting}
            className="text-red-600 hover:text-red-700 hover:bg-red-50"
          >
            {locale === 'ar' ? 'حذف' : 'Delete'}
          </Button>
          <Link href={`/${locale}/editor?edit=${invitationId}`}>
            <Button variant="secondary" size="sm" icon={<Edit className="w-4 h-4" />}>
              {locale === 'ar' ? 'تعديل' : 'Edit'}
            </Button>
          </Link>
          <Button
            size="sm"
            icon={<Share2 className="w-4 h-4" />}
            onClick={() => setShowShareDialog(true)}
          >
            {locale === 'ar' ? 'مشاركة' : 'Share'}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Preview & Details */}
        <div className="space-y-6">
          {/* Preview */}
          <div className="card p-4">
            <div className="aspect-[3/4] bg-slate-100 rounded-lg overflow-hidden flex items-center justify-center">
              <CanvasPreview
                designData={invitation.designData}
                className="w-full h-full"
                maxWidth={300}
                maxHeight={400}
              />
            </div>
            <div className="mt-4 flex items-center gap-2">
              <a
                href={`/${locale}/i/${invitation.shortCode}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="secondary" className="w-full" icon={<ExternalLink className="w-4 h-4" />}>
                  {locale === 'ar' ? 'معاينة' : 'Preview'}
                </Button>
              </a>
              <Button variant="ghost" icon={<Copy className="w-4 h-4" />} onClick={handleCopyLink}>
                {locale === 'ar' ? 'نسخ الرابط' : 'Copy Link'}
              </Button>
            </div>
          </div>

          {/* Event Details */}
          <div className="card p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-slate-900">
                {locale === 'ar' ? 'تفاصيل المناسبة' : 'Event Details'}
              </h3>
              <button
                onClick={openEventDetailsDialog}
                className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors"
                title={locale === 'ar' ? 'تعديل' : 'Edit'}
              >
                <Edit className="w-4 h-4 text-slate-500" />
              </button>
            </div>
            {invitation.eventDetails.date ? (
              <>
                <div className="flex items-center gap-2 text-slate-600">
                  <Calendar className="w-4 h-4 text-indigo-600" />
                  <span>
                    {new Date(invitation.eventDetails.date).toLocaleDateString(
                      locale === 'ar' ? 'ar-SA' : 'en-US',
                      { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }
                    )}
                  </span>
                </div>
                {invitation.eventDetails.time && (
                  <div className="flex items-center gap-2 text-slate-600">
                    <Clock className="w-4 h-4 text-indigo-600" />
                    <span>{invitation.eventDetails.time}</span>
                  </div>
                )}
                {(invitation.eventDetails.venue || invitation.eventDetails.address) && (
                  <div className="flex items-start gap-2 text-slate-600">
                    <MapPin className="w-4 h-4 text-indigo-600 mt-0.5" />
                    <div>
                      {invitation.eventDetails.venue && (
                        <p>{invitation.eventDetails.venue}</p>
                      )}
                      {invitation.eventDetails.address && (
                        <p className="text-sm text-slate-500">{invitation.eventDetails.address}</p>
                      )}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <button
                onClick={openEventDetailsDialog}
                className="text-indigo-600 text-sm hover:text-indigo-700"
              >
                {locale === 'ar' ? '+ إضافة تفاصيل المناسبة' : '+ Add event details'}
              </button>
            )}
            {invitation.welcomeMessage && (
              <div className="pt-2 border-t border-slate-100">
                <p className="text-sm text-slate-500 mb-1">
                  {locale === 'ar' ? 'رسالة الترحيب:' : 'Welcome message:'}
                </p>
                <p className="text-slate-700 text-sm">{invitation.welcomeMessage}</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Stats & Activity */}
        <div className="lg:col-span-2 space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
            {stats.map((stat, index) => (
              <div key={index} className="card p-4 text-center">
                <div className={`inline-flex p-2 rounded-lg ${stat.color} mb-2`}>
                  <stat.icon className="w-5 h-5" />
                </div>
                <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                <p className="text-sm text-slate-500">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Activity Tabs */}
          <div className="card">
            <div className="flex border-b border-slate-200">
              <button
                onClick={() => setActiveTab('responses')}
                className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${
                  activeTab === 'responses'
                    ? 'text-indigo-600 border-b-2 border-indigo-600'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                <div className="flex items-center justify-center gap-2">
                  <Users className="w-4 h-4" />
                  {t('responses')} ({responses.length})
                </div>
              </button>
              <button
                onClick={() => setActiveTab('messages')}
                className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${
                  activeTab === 'messages'
                    ? 'text-indigo-600 border-b-2 border-indigo-600'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                <div className="flex items-center justify-center gap-2">
                  <MessageSquare className="w-4 h-4" />
                  {t('messages')} ({messages.length})
                </div>
              </button>
              <button
                onClick={() => setActiveTab('guests')}
                className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${
                  activeTab === 'guests'
                    ? 'text-indigo-600 border-b-2 border-indigo-600'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                <div className="flex items-center justify-center gap-2">
                  <QrCode className="w-4 h-4" />
                  {locale === 'ar' ? 'الضيوف' : 'Guests'} ({guestInvites.length})
                </div>
              </button>
            </div>

            <div className="p-4 max-h-96 overflow-y-auto">
              {activeTab === 'responses' ? (
                responses.length === 0 ? (
                  <div className="text-center py-8">
                    <Users className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                    <p className="text-slate-500">
                      {locale === 'ar' ? 'لا توجد ردود بعد' : 'No responses yet'}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {responses.map((response) => (
                      <div
                        key={response.id}
                        className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg"
                      >
                        <div
                          className={`p-2 rounded-full ${
                            response.status === 'accepted'
                              ? 'bg-green-100 text-green-600'
                              : response.status === 'declined'
                              ? 'bg-red-100 text-red-600'
                              : 'bg-amber-100 text-amber-600'
                          }`}
                        >
                          {response.status === 'accepted' ? (
                            <Check className="w-4 h-4" />
                          ) : response.status === 'declined' ? (
                            <X className="w-4 h-4" />
                          ) : (
                            <HelpCircle className="w-4 h-4" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <p className="font-medium text-slate-900">
                              {response.guestName}
                              {response.guestCount > 1 && (
                                <span className="text-slate-500 text-sm ms-1">
                                  (+{response.guestCount - 1})
                                </span>
                              )}
                            </p>
                            <span className="text-xs text-slate-400">
                              {response.createdAt.toLocaleDateString()}
                            </span>
                          </div>
                          {response.message && (
                            <p className="text-sm text-slate-600 mt-1">
                              {response.message}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )
              ) : activeTab === 'messages' ? (
                messages.length === 0 ? (
                  <div className="text-center py-8">
                    <MessageSquare className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                    <p className="text-slate-500">
                      {locale === 'ar' ? 'لا توجد رسائل بعد' : 'No messages yet'}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {messages.map((msg) => (
                      <div
                        key={msg.id}
                        className="p-3 bg-slate-50 rounded-lg"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <p className="font-medium text-slate-900">{msg.senderName}</p>
                          <span className="text-xs text-slate-400">
                            {msg.createdAt.toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-slate-600">{msg.message}</p>
                      </div>
                    ))}
                  </div>
                )
              ) : (
                /* Guests Tab Content */
                guestInvites.length === 0 ? (
                  <div className="text-center py-8">
                    <QrCode className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                    <p className="text-slate-500 mb-3">
                      {locale === 'ar' ? 'لا يوجد ضيوف مدعوين بعد' : 'No guests invited yet'}
                    </p>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => setShowSendToContacts(true)}
                    >
                      {locale === 'ar' ? 'دعوة من جهات الاتصال' : 'Invite from Contacts'}
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {guestInvites.map((guest) => {
                      const guestUrl = getInvitationUrl(invitation.shortCode, guest.guestCode);

                      return (
                        <div
                          key={guest.id}
                          className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg"
                        >
                          <div
                            className={`p-2 rounded-full ${
                              guest.status === 'accepted'
                                ? 'bg-green-100 text-green-600'
                                : guest.status === 'declined'
                                ? 'bg-red-100 text-red-600'
                                : guest.status === 'maybe'
                                ? 'bg-amber-100 text-amber-600'
                                : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {guest.status === 'accepted' ? (
                              <UserCheck className="w-4 h-4" />
                            ) : guest.status === 'declined' ? (
                              <UserX className="w-4 h-4" />
                            ) : guest.status === 'maybe' ? (
                              <HelpCircle className="w-4 h-4" />
                            ) : (
                              <Users className="w-4 h-4" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <p className="font-medium text-slate-900">
                                {guest.contactName}
                              </p>
                              <span
                                className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                                  guest.status === 'accepted'
                                    ? 'bg-green-100 text-green-700'
                                    : guest.status === 'declined'
                                    ? 'bg-red-100 text-red-700'
                                    : guest.status === 'maybe'
                                    ? 'bg-amber-100 text-amber-700'
                                    : 'bg-slate-100 text-slate-700'
                                }`}
                              >
                                {guest.status === 'accepted'
                                  ? locale === 'ar' ? 'قبول' : 'Accepted'
                                  : guest.status === 'declined'
                                  ? locale === 'ar' ? 'اعتذار' : 'Declined'
                                  : guest.status === 'maybe'
                                  ? locale === 'ar' ? 'ربما' : 'Maybe'
                                  : locale === 'ar' ? 'بانتظار الرد' : 'Pending'}
                              </span>
                            </div>
                            <p className="text-sm text-slate-500 truncate">
                              {guest.contactEmail || guest.contactPhone}
                            </p>
                            <div className="flex items-center gap-2 mt-2">
                              <button
                                onClick={() => setSelectedGuestQR(guest)}
                                className="flex items-center gap-1 text-xs text-indigo-600 hover:text-indigo-700"
                              >
                                <QrCode className="w-3.5 h-3.5" />
                                {locale === 'ar' ? 'عرض QR' : 'View QR'}
                              </button>
                              <button
                                onClick={async () => {
                                  try {
                                    await navigator.clipboard.writeText(guestUrl);
                                    toast.success(locale === 'ar' ? 'تم نسخ الرابط' : 'Link copied');
                                  } catch {
                                    toast.error(locale === 'ar' ? 'فشل النسخ' : 'Failed to copy');
                                  }
                                }}
                                className="flex items-center gap-1 text-xs text-slate-600 hover:text-slate-700"
                              >
                                <Copy className="w-3.5 h-3.5" />
                                {locale === 'ar' ? 'نسخ الرابط' : 'Copy Link'}
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Share Dialog */}
      {showShareDialog && (
        <ShareDialog
          locale={locale}
          invitationId={invitation.id}
          shortCode={invitation.shortCode}
          title={invitation.title}
          welcomeMessage={invitation.welcomeMessage}
          onClose={() => setShowShareDialog(false)}
          onSendToContacts={() => {
            setShowShareDialog(false);
            setShowSendToContacts(true);
          }}
        />
      )}

      {/* Send to Contacts Dialog */}
      {showSendToContacts && (
        <SendToContactsDialog
          locale={locale}
          invitationId={invitation.id}
          shortCode={invitation.shortCode}
          title={invitation.title}
          welcomeMessage={invitation.welcomeMessage}
          eventDate={invitation.eventDetails.date || undefined}
          eventTime={invitation.eventDetails.time || undefined}
          eventVenue={invitation.eventDetails.venue || undefined}
          onClose={() => setShowSendToContacts(false)}
        />
      )}

      {/* Event Details Dialog */}
      {showEventDetailsDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-lg overflow-hidden">
            {/* Header */}
            <div className="p-4 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">
                {locale === 'ar' ? 'تفاصيل المناسبة' : 'Event Details'}
              </h2>
              <button
                onClick={() => setShowEventDetailsDialog(false)}
                className="p-2 hover:bg-slate-100 rounded-lg"
              >
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            <div className="p-4 space-y-4 max-h-[70vh] overflow-y-auto">
              {/* Date */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  {locale === 'ar' ? 'تاريخ المناسبة' : 'Event Date'}
                </label>
                <input
                  type="date"
                  value={eventDetailsForm.date}
                  onChange={(e) => setEventDetailsForm({ ...eventDetailsForm, date: e.target.value })}
                  className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>

              {/* Time */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  {locale === 'ar' ? 'وقت المناسبة' : 'Event Time'}
                </label>
                <input
                  type="time"
                  value={eventDetailsForm.time}
                  onChange={(e) => setEventDetailsForm({ ...eventDetailsForm, time: e.target.value })}
                  className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>

              {/* Venue */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  {locale === 'ar' ? 'اسم المكان' : 'Venue Name'}
                </label>
                <input
                  type="text"
                  value={eventDetailsForm.venue}
                  onChange={(e) => setEventDetailsForm({ ...eventDetailsForm, venue: e.target.value })}
                  placeholder={locale === 'ar' ? 'مثال: فندق الريتز كارلتون' : 'e.g. The Ritz-Carlton Hotel'}
                  className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>

              {/* Address */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  {locale === 'ar' ? 'العنوان' : 'Address'}
                </label>
                <input
                  type="text"
                  value={eventDetailsForm.address}
                  onChange={(e) => setEventDetailsForm({ ...eventDetailsForm, address: e.target.value })}
                  placeholder={locale === 'ar' ? 'العنوان الكامل' : 'Full address'}
                  className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>

              {/* Location Link */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  {locale === 'ar' ? 'رابط الموقع (خرائط)' : 'Location Link (Maps)'}
                </label>
                <input
                  type="url"
                  value={eventDetailsForm.locationLink}
                  onChange={(e) => setEventDetailsForm({ ...eventDetailsForm, locationLink: e.target.value })}
                  placeholder="https://maps.google.com/..."
                  className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  dir="ltr"
                />
              </div>

              {/* Welcome Message */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  {locale === 'ar' ? 'رسالة ترحيبية للضيوف' : 'Welcome Message for Guests'}
                </label>
                <textarea
                  value={eventDetailsForm.welcomeMessage}
                  onChange={(e) => setEventDetailsForm({ ...eventDetailsForm, welcomeMessage: e.target.value })}
                  placeholder={locale === 'ar' ? 'رسالة تظهر للضيوف عند فتح الدعوة...' : 'A message displayed to guests when they open the invitation...'}
                  rows={3}
                  className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 resize-none"
                />
                <p className="text-xs text-slate-500 mt-1">
                  {locale === 'ar' ? 'ستظهر هذه الرسالة للضيوف عند فتح الدعوة' : 'This message will be shown to guests when they open the invitation'}
                </p>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-slate-200 flex items-center justify-end gap-3">
              <Button
                variant="secondary"
                onClick={() => setShowEventDetailsDialog(false)}
              >
                {locale === 'ar' ? 'إلغاء' : 'Cancel'}
              </Button>
              <Button
                onClick={handleSaveEventDetails}
                loading={savingDetails}
              >
                {locale === 'ar' ? 'حفظ' : 'Save'}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Guest QR Code Dialog */}
      {selectedGuestQR && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-sm overflow-hidden">
            {/* Header */}
            <div className="p-4 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">
                {locale === 'ar' ? 'رمز QR للضيف' : 'Guest QR Code'}
              </h2>
              <button
                onClick={() => setSelectedGuestQR(null)}
                className="p-2 hover:bg-slate-100 rounded-lg"
              >
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            <div className="p-6 flex flex-col items-center">
              {/* Guest Info */}
              <div className="text-center mb-4">
                <p className="font-semibold text-slate-900 text-lg">
                  {selectedGuestQR.contactName}
                </p>
                <p className="text-sm text-slate-500">
                  {selectedGuestQR.contactEmail || selectedGuestQR.contactPhone}
                </p>
                <span
                  className={`inline-block mt-2 px-2 py-0.5 rounded-full text-xs font-medium ${
                    selectedGuestQR.status === 'accepted'
                      ? 'bg-green-100 text-green-700'
                      : selectedGuestQR.status === 'declined'
                      ? 'bg-red-100 text-red-700'
                      : selectedGuestQR.status === 'maybe'
                      ? 'bg-amber-100 text-amber-700'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {selectedGuestQR.status === 'accepted'
                    ? locale === 'ar' ? 'قبول' : 'Accepted'
                    : selectedGuestQR.status === 'declined'
                    ? locale === 'ar' ? 'اعتذار' : 'Declined'
                    : selectedGuestQR.status === 'maybe'
                    ? locale === 'ar' ? 'ربما' : 'Maybe'
                    : locale === 'ar' ? 'بانتظار الرد' : 'Pending'}
                </span>
              </div>

              {/* QR Code */}
              <div id="guest-qr-code" className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <QRCodeSVG
                  value={getInvitationUrl(invitation.shortCode, selectedGuestQR.guestCode)}
                  size={200}
                  level="H"
                  includeMargin={true}
                />
              </div>

              {/* Instructions */}
              <p className="text-sm text-slate-500 text-center mt-4 max-w-xs">
                {locale === 'ar'
                  ? 'امسح هذا الرمز عند دخول المناسبة للتحقق من هوية الضيف'
                  : 'Scan this code at event entry to verify guest identity'}
              </p>

              {/* Actions */}
              <div className="flex items-center gap-3 mt-4 w-full">
                <Button
                  variant="secondary"
                  className="flex-1"
                  onClick={async () => {
                    const guestUrl = getInvitationUrl(invitation.shortCode, selectedGuestQR.guestCode);
                    try {
                      await navigator.clipboard.writeText(guestUrl);
                      toast.success(locale === 'ar' ? 'تم نسخ الرابط' : 'Link copied');
                    } catch {
                      toast.error(locale === 'ar' ? 'فشل النسخ' : 'Failed to copy');
                    }
                  }}
                  icon={<Copy className="w-4 h-4" />}
                >
                  {locale === 'ar' ? 'نسخ الرابط' : 'Copy Link'}
                </Button>
                <Button
                  className="flex-1"
                  onClick={() => {
                    // Download QR as image
                    const svg = document.querySelector('#guest-qr-code svg');
                    if (!svg) return;

                    const svgData = new XMLSerializer().serializeToString(svg);
                    const canvas = document.createElement('canvas');
                    const ctx = canvas.getContext('2d');
                    const img = new Image();

                    img.onload = () => {
                      canvas.width = img.width;
                      canvas.height = img.height;
                      ctx?.drawImage(img, 0, 0);
                      const pngUrl = canvas.toDataURL('image/png');
                      const link = document.createElement('a');
                      link.download = `qr-${selectedGuestQR.contactName.replace(/\s+/g, '-')}.png`;
                      link.href = pngUrl;
                      link.click();
                    };

                    img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
                  }}
                  icon={<QrCode className="w-4 h-4" />}
                >
                  {locale === 'ar' ? 'تحميل' : 'Download'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
