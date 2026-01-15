'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import {
  MapPin,
  Calendar,
  Clock,
  Phone,
  Mail,
  Check,
  X,
  HelpCircle,
  MessageSquare,
  Share2,
  CalendarPlus,
  Users,
  Heart,
  Send,
  Ticket,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import {
  doc,
  getDoc,
  updateDoc,
  increment,
  addDoc,
  collection,
  serverTimestamp,
  query,
  where,
  getDocs,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Button } from '@/components/ui/Button';
import toast from 'react-hot-toast';
import { fabric } from 'fabric';

interface Invitation {
  id: string;
  userId: string;
  title: string;
  designData: string;
  welcomeMessage?: string;
  eventDetails: {
    date: string | null;
    time?: string;
    venue: string;
    address: string;
    locationLink?: string;
  };
  contactInfo: {
    phone?: string;
    email?: string;
    whatsapp?: string;
  };
  links: {
    congratulations?: string;
    apology?: string;
    support?: string;
  };
  settings: {
    allowRSVP: boolean;
    allowMessages: boolean;
    showGuestCount: boolean;
    language: string;
  };
  stats: {
    views: number;
    accepted: number;
    declined: number;
    pending: number;
    messagesReceived: number;
  };
}

interface RSVPResponse {
  id: string;
  status: 'accepted' | 'declined' | 'maybe';
  guestName: string;
  guestCount: number;
  message?: string;
}

interface GuestInvite {
  id: string;
  contactId: string;
  contactName: string;
  contactEmail: string | null;
  contactPhone: string | null;
  guestCode: string;
}

export default function PublicInvitationPage() {
  const params = useParams();
  const locale = params.locale as string;
  const shortCode = params.shortCode as string;
  const t = useTranslations('rsvp');

  // Get guest code from URL if present
  const [guestCode, setGuestCode] = useState<string | null>(null);
  const [guestInvite, setGuestInvite] = useState<GuestInvite | null>(null);

  const [invitation, setInvitation] = useState<Invitation | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showRSVP, setShowRSVP] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [rsvpStatus, setRsvpStatus] = useState<'accepted' | 'declined' | 'maybe' | null>(null);
  const [guestName, setGuestName] = useState('');
  const [guestCount, setGuestCount] = useState(1);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [hasResponded, setHasResponded] = useState(false);
  const [existingResponse, setExistingResponse] = useState<RSVPResponse | null>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const fabricCanvasRef = React.useRef<fabric.Canvas | null>(null);
  const [canvasDimensions, setCanvasDimensions] = useState({ width: 600, height: 800 });
  const [canvasReady, setCanvasReady] = useState(false);

  // Get guest code from URL on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const code = urlParams.get('g');
      if (code) {
        setGuestCode(code);
      }
    }
  }, []);

  useEffect(() => {
    fetchInvitation();
  }, [shortCode]);

  // Fetch guest invite when we have a guest code
  useEffect(() => {
    if (guestCode && !guestInvite) {
      fetchGuestInvite();
    }
  }, [guestCode]);

  const fetchGuestInvite = async () => {
    if (!guestCode) return;

    try {
      // Find the guest invite by guestCode
      const q = query(
        collection(db, 'invitationGuests'),
        where('shortCode', '==', shortCode),
        where('guestCode', '==', guestCode)
      );
      const snapshot = await getDocs(q);

      if (!snapshot.empty) {
        const docData = snapshot.docs[0];
        const data = docData.data();
        const invite: GuestInvite = {
          id: docData.id,
          contactId: data.contactId,
          contactName: data.contactName,
          contactEmail: data.contactEmail,
          contactPhone: data.contactPhone,
          guestCode: data.guestCode,
        };
        setGuestInvite(invite);
        // Pre-fill the guest name
        setGuestName(invite.contactName);
      }
    } catch (error) {
      console.error('Error fetching guest invite:', error);
    }
  };

  const fetchInvitation = async () => {
    try {
      // Find invitation by shortCode
      const q = query(
        collection(db, 'invitations'),
        where('shortCode', '==', shortCode)
      );
      const snapshot = await getDocs(q);

      if (snapshot.empty) {
        setError(locale === 'ar' ? 'الدعوة غير موجودة' : 'Invitation not found');
        return;
      }

      const docData = snapshot.docs[0];
      const invitationData = {
        id: docData.id,
        ...docData.data(),
      } as Invitation;

      setInvitation(invitationData);

      // Increment view count
      await updateDoc(doc(db, 'invitations', docData.id), {
        'stats.views': increment(1),
      });

      // Check for existing response (using localStorage with guest code if available)
      const storageKey = guestCode ? `rsvp_${shortCode}_${guestCode}` : `rsvp_${shortCode}`;
      const storedResponse = localStorage.getItem(storageKey);
      if (storedResponse) {
        const response = JSON.parse(storedResponse);
        setExistingResponse(response);
        setHasResponded(true);
      }
    } catch (error) {
      console.error('Error fetching invitation:', error);
      setError(locale === 'ar' ? 'حدث خطأ' : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const renderCanvas = useCallback(() => {
    if (!canvasRef.current || !invitation?.designData) {
      return;
    }

    // Clean up any previous canvas
    if (fabricCanvasRef.current) {
      try {
        fabricCanvasRef.current.dispose();
      } catch {
        // Ignore disposal errors
      }
      fabricCanvasRef.current = null;
    }

    try {
      const designData = JSON.parse(invitation.designData);

      // Get canvas dimensions from the saved data
      const originalWidth = designData.width || 600;
      const originalHeight = designData.height || 800;

      // Store dimensions for responsive container sizing
      setCanvasDimensions({ width: originalWidth, height: originalHeight });

      // Check if we have objects to load
      if (!designData.objects || designData.objects.length === 0) {
        console.warn('No objects in design data!');
        return;
      }

      // Recursively strip interactive properties from all objects (including nested group children)
      interface CanvasObjectData {
        objects?: CanvasObjectData[];
        [key: string]: unknown;
      }

      const stripInteractiveProps = (obj: CanvasObjectData): CanvasObjectData => {
        const cleaned: CanvasObjectData = {
          ...obj,
          hasControls: false,
          hasBorders: false,
          selectable: false,
          evented: false,
          lockMovementX: true,
          lockMovementY: true,
        };

        // Handle nested objects in groups
        if (cleaned.objects && Array.isArray(cleaned.objects)) {
          cleaned.objects = cleaned.objects.map(stripInteractiveProps);
        }

        return cleaned;
      };

      const cleanedData = {
        ...designData,
        objects: designData.objects.map(stripInteractiveProps),
      };

      // Calculate scale to fit in container (similar to CanvasPreview approach)
      const maxWidth = containerRef.current?.clientWidth || 600;
      const maxHeight = typeof window !== 'undefined' ? window.innerHeight * 0.7 : 600; // 70% of viewport height
      const scale = Math.min(maxWidth / originalWidth, maxHeight / originalHeight, 1);
      const scaledWidth = originalWidth * scale;
      const scaledHeight = originalHeight * scale;

      // Create the canvas at original size
      const canvas = new fabric.Canvas(canvasRef.current, {
        width: originalWidth,
        height: originalHeight,
        backgroundColor: designData.background || designData.backgroundColor || '#ffffff',
        selection: false,
        interactive: false,
        renderOnAddRemove: false,
      });

      // Store reference for cleanup
      fabricCanvasRef.current = canvas;

      // Load from cleaned JSON (with interactive properties disabled)
      canvas.loadFromJSON(
        cleanedData,
        () => {
          // Check if canvas is still valid before rendering
          if (fabricCanvasRef.current !== canvas) return;

          // Apply zoom to scale down (same approach as CanvasPreview)
          canvas.setZoom(scale);
          canvas.setWidth(scaledWidth);
          canvas.setHeight(scaledHeight);
          canvas.renderAll();
          setCanvasReady(true);

          // Re-render after delays to ensure fonts and images are loaded
          setTimeout(() => {
            if (fabricCanvasRef.current === canvas) {
              try {
                canvas.renderAll();
              } catch { /* canvas disposed */ }
            }
          }, 100);
          setTimeout(() => {
            if (fabricCanvasRef.current === canvas) {
              try {
                canvas.renderAll();
              } catch { /* canvas disposed */ }
            }
          }, 300);
          setTimeout(() => {
            if (fabricCanvasRef.current === canvas) {
              try {
                canvas.renderAll();
              } catch { /* canvas disposed */ }
            }
          }, 1000);
        },
        // Reviver function to handle custom object types and errors
        (o: unknown, object: unknown) => {
          // This handles each object as it's deserialized
          // If there's an issue with an object, it will be logged
          if (!object) {
            console.warn('Failed to deserialize object:', o);
          }
        }
      );

      // Fallback: Set canvas ready after timeout in case loadFromJSON callback doesn't fire
      setTimeout(() => {
        if (fabricCanvasRef.current === canvas && !canvasReady) {
          canvas.setZoom(scale);
          canvas.setWidth(scaledWidth);
          canvas.setHeight(scaledHeight);
          canvas.renderAll();
          setCanvasReady(true);
        }
      }, 2000);
    } catch (e) {
      console.error('Error loading design:', e);
      setCanvasReady(true); // Show something even on error
    }
  }, [invitation?.designData]);

  useEffect(() => {
    if (invitation?.designData) {
      // Small delay to ensure canvas element is ready
      const timeoutId = setTimeout(() => {
        renderCanvas();
      }, 100);
      return () => {
        clearTimeout(timeoutId);
        // Cleanup canvas on unmount
        if (fabricCanvasRef.current) {
          try {
            fabricCanvasRef.current.dispose();
          } catch {
            // Ignore disposal errors
          }
          fabricCanvasRef.current = null;
        }
      };
    }
  }, [invitation?.designData, renderCanvas]);

  const handleRSVP = async () => {
    // Only require name if no guest invite (anonymous RSVP)
    if (!guestInvite && !guestName.trim()) {
      toast.error(locale === 'ar' ? 'الاسم مطلوب' : 'Name is required');
      return;
    }

    if (!rsvpStatus) {
      toast.error(locale === 'ar' ? 'اختر حالة الحضور' : 'Select attendance status');
      return;
    }

    // Use guest invite name if available
    const finalGuestName = guestInvite ? guestInvite.contactName : guestName.trim();

    setSubmitting(true);

    try {
      // Save response to Firestore
      const responseData = {
        invitationId: invitation?.id,
        shortCode,
        guestCode: guestCode || null, // Link to the guest invite if available
        guestInviteId: guestInvite?.id || null,
        contactId: guestInvite?.contactId || null, // Link to the contact
        status: rsvpStatus,
        guestName: finalGuestName,
        guestCount: rsvpStatus === 'accepted' ? guestCount : 0,
        message: message.trim() || null,
        createdAt: serverTimestamp(),
      };

      await addDoc(collection(db, 'rsvpResponses'), responseData);

      // Update invitation stats
      const statField = rsvpStatus === 'accepted' ? 'stats.accepted' :
                        rsvpStatus === 'declined' ? 'stats.declined' : 'stats.pending';

      await updateDoc(doc(db, 'invitations', invitation!.id), {
        [statField]: increment(1),
      });

      // If we have a guest invite, update its status
      if (guestInvite) {
        await updateDoc(doc(db, 'invitationGuests', guestInvite.id), {
          status: rsvpStatus,
          respondedAt: serverTimestamp(),
        });
      }

      // Create notification for invitation owner
      const notificationType = rsvpStatus === 'accepted' ? 'rsvp_accepted' : 'rsvp_declined';
      const notificationTitle = rsvpStatus === 'accepted'
        ? (locale === 'ar' ? 'قبول دعوة جديد' : 'New RSVP Accepted')
        : (locale === 'ar' ? 'اعتذار عن دعوة' : 'RSVP Declined');
      const notificationMessage = rsvpStatus === 'accepted'
        ? (locale === 'ar'
            ? `${finalGuestName} قبل دعوتك "${invitation?.title}" (${guestCount} ${guestCount === 1 ? 'شخص' : 'أشخاص'})`
            : `${finalGuestName} accepted your invitation "${invitation?.title}" (${guestCount} ${guestCount === 1 ? 'person' : 'people'})`)
        : (locale === 'ar'
            ? `${finalGuestName} اعتذر عن دعوتك "${invitation?.title}"`
            : `${finalGuestName} declined your invitation "${invitation?.title}"`);

      await addDoc(collection(db, 'notifications'), {
        userId: invitation?.userId,
        type: notificationType,
        title: notificationTitle,
        message: notificationMessage,
        invitationId: invitation?.id,
        invitationTitle: invitation?.title,
        responderName: finalGuestName,
        isRead: false,
        createdAt: serverTimestamp(),
      });

      // Store in localStorage (include guest code in key if available)
      const storageKey = guestCode ? `rsvp_${shortCode}_${guestCode}` : `rsvp_${shortCode}`;
      localStorage.setItem(storageKey, JSON.stringify({
        status: rsvpStatus,
        guestName: finalGuestName,
        guestCount,
      }));

      setHasResponded(true);
      setExistingResponse({
        id: '',
        status: rsvpStatus,
        guestName: finalGuestName,
        guestCount,
      });

      toast.success(t('thanksForResponse'));
      setShowRSVP(false);
    } catch (error) {
      console.error('Error submitting RSVP:', error);
      toast.error(locale === 'ar' ? 'حدث خطأ' : 'An error occurred');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSendMessage = async () => {
    if (!message.trim()) {
      toast.error(locale === 'ar' ? 'الرسالة مطلوبة' : 'Message is required');
      return;
    }

    setSubmitting(true);

    try {
      await addDoc(collection(db, 'invitationMessages'), {
        invitationId: invitation?.id,
        shortCode,
        senderName: guestName.trim() || (locale === 'ar' ? 'مجهول' : 'Anonymous'),
        message: message.trim(),
        createdAt: serverTimestamp(),
      });

      await updateDoc(doc(db, 'invitations', invitation!.id), {
        'stats.messagesReceived': increment(1),
      });

      // Create notification for invitation owner
      const senderDisplayName = guestName.trim() || (locale === 'ar' ? 'مجهول' : 'Anonymous');
      await addDoc(collection(db, 'notifications'), {
        userId: invitation?.userId,
        type: 'new_message',
        title: locale === 'ar' ? 'رسالة جديدة' : 'New Message',
        message: locale === 'ar'
          ? `${senderDisplayName} أرسل رسالة على دعوتك "${invitation?.title}"`
          : `${senderDisplayName} sent a message on your invitation "${invitation?.title}"`,
        invitationId: invitation?.id,
        invitationTitle: invitation?.title,
        responderName: senderDisplayName,
        isRead: false,
        createdAt: serverTimestamp(),
      });

      toast.success(locale === 'ar' ? 'تم إرسال رسالتك' : 'Your message has been sent');
      setMessage('');
      setShowMessage(false);
    } catch (error) {
      console.error('Error sending message:', error);
      toast.error(locale === 'ar' ? 'حدث خطأ' : 'An error occurred');
    } finally {
      setSubmitting(false);
    }
  };

  const handleAddToCalendar = (type: 'google' | 'apple' | 'outlook') => {
    if (!invitation?.eventDetails.date) {
      toast.error(locale === 'ar' ? 'تاريخ المناسبة غير محدد' : 'Event date not set');
      return;
    }

    const event = {
      title: invitation.title,
      date: invitation.eventDetails.date,
      location: invitation.eventDetails.venue || invitation.eventDetails.address || '',
      description: `${locale === 'ar' ? 'دعوة من' : 'Invitation from'} Invitify`,
    };

    const startDate = new Date(event.date);
    const endDate = new Date(startDate.getTime() + 2 * 60 * 60 * 1000); // 2 hours later

    const formatDate = (date: Date) => {
      return date.toISOString().replace(/-|:|\.\d{3}/g, '');
    };

    let url = '';

    switch (type) {
      case 'google':
        url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(event.title)}&dates=${formatDate(startDate)}/${formatDate(endDate)}&location=${encodeURIComponent(event.location)}&details=${encodeURIComponent(event.description)}`;
        break;
      case 'apple':
      case 'outlook':
        // Generate ICS file
        const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
DTSTART:${formatDate(startDate)}
DTEND:${formatDate(endDate)}
SUMMARY:${event.title}
LOCATION:${event.location}
DESCRIPTION:${event.description}
END:VEVENT
END:VCALENDAR`;

        const blob = new Blob([icsContent], { type: 'text/calendar' });
        url = URL.createObjectURL(blob);

        const link = document.createElement('a');
        link.href = url;
        link.download = `${event.title}.ics`;
        link.click();

        URL.revokeObjectURL(url);
        return;
    }

    window.open(url, '_blank');
  };

  const handleShare = () => {
    const shareUrl = window.location.href;
    // Use welcome message if available, otherwise just the title
    const shareText = invitation?.welcomeMessage
      ? `${invitation.title}\n\n${invitation.welcomeMessage}`
      : invitation?.title || '';

    if (navigator.share) {
      navigator.share({
        title: invitation?.title,
        text: shareText,
        url: shareUrl,
      });
    } else {
      // Copy both the message and URL
      const copyText = invitation?.welcomeMessage
        ? `${invitation.title}\n${invitation.welcomeMessage}\n\n${shareUrl}`
        : shareUrl;
      navigator.clipboard.writeText(copyText);
      toast.success(locale === 'ar' ? 'تم نسخ الرابط' : 'Link copied');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (error || !invitation) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl p-8 text-center max-w-md">
          <X className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-slate-900 mb-2">
            {locale === 'ar' ? 'عذراً!' : 'Sorry!'}
          </h1>
          <p className="text-slate-600">
            {error || (locale === 'ar' ? 'الدعوة غير موجودة' : 'Invitation not found')}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 py-8 px-4">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Invitation Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Canvas Preview */}
          <div
            ref={containerRef}
            className="relative flex justify-center items-center bg-slate-50 overflow-hidden p-4"
            style={{ minHeight: '300px' }}
          >
            {/* Loading indicator */}
            {!canvasReady && (
              <div className="absolute inset-0 flex items-center justify-center bg-slate-100">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-indigo-600"></div>
              </div>
            )}
            <canvas ref={canvasRef} className="max-w-full" />
          </div>

          {/* Event Details */}
          <div className="p-6 space-y-4">
            <h1 className="text-2xl font-bold text-slate-900 text-center">
              {invitation.title}
            </h1>

            {/* Welcome Message */}
            {invitation.welcomeMessage && (
              <div className="bg-indigo-50 rounded-lg p-4 text-center">
                <p className="text-indigo-900">{invitation.welcomeMessage}</p>
              </div>
            )}

            {/* Date & Time */}
            {invitation.eventDetails.date && (
              <div className="flex items-center gap-3 text-slate-600">
                <Calendar className="w-5 h-5 text-indigo-600" />
                <span>
                  {new Date(invitation.eventDetails.date).toLocaleDateString(
                    locale === 'ar' ? 'ar-SA' : 'en-US',
                    { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }
                  )}
                </span>
              </div>
            )}

            {invitation.eventDetails.time && (
              <div className="flex items-center gap-3 text-slate-600">
                <Clock className="w-5 h-5 text-indigo-600" />
                <span>{invitation.eventDetails.time}</span>
              </div>
            )}

            {/* Venue */}
            {(invitation.eventDetails.venue || invitation.eventDetails.address) && (
              <div className="flex items-start gap-3 text-slate-600">
                <MapPin className="w-5 h-5 text-indigo-600 mt-0.5" />
                <div>
                  {invitation.eventDetails.venue && (
                    <p className="font-medium">{invitation.eventDetails.venue}</p>
                  )}
                  {invitation.eventDetails.address && (
                    <p className="text-sm">{invitation.eventDetails.address}</p>
                  )}
                  {invitation.eventDetails.locationLink && (
                    <a
                      href={invitation.eventDetails.locationLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-indigo-600 hover:underline"
                    >
                      {locale === 'ar' ? 'فتح في الخريطة' : 'Open in Maps'}
                    </a>
                  )}
                </div>
              </div>
            )}

            {/* Contact Info */}
            {(invitation.contactInfo.phone || invitation.contactInfo.email) && (
              <div className="flex flex-wrap gap-4 pt-2">
                {invitation.contactInfo.phone && (
                  <a
                    href={`tel:${invitation.contactInfo.phone}`}
                    className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{invitation.contactInfo.phone}</span>
                  </a>
                )}
                {invitation.contactInfo.email && (
                  <a
                    href={`mailto:${invitation.contactInfo.email}`}
                    className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700"
                  >
                    <Mail className="w-4 h-4" />
                    <span>{invitation.contactInfo.email}</span>
                  </a>
                )}
              </div>
            )}

            {/* Stats */}
            {invitation.settings.showGuestCount && (
              <div className="flex items-center gap-2 text-slate-500 pt-2">
                <Users className="w-4 h-4" />
                <span className="text-sm">
                  {locale === 'ar'
                    ? `${invitation.stats.accepted} سيحضرون`
                    : `${invitation.stats.accepted} attending`}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* RSVP Section */}
        {invitation.settings.allowRSVP && (
          <div className="bg-white rounded-2xl shadow-xl p-6">
            {hasResponded && existingResponse ? (
              <div className="text-center">
                <div
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${
                    existingResponse.status === 'accepted'
                      ? 'bg-green-100 text-green-700'
                      : existingResponse.status === 'declined'
                      ? 'bg-red-100 text-red-700'
                      : 'bg-amber-100 text-amber-700'
                  }`}
                >
                  {existingResponse.status === 'accepted' ? (
                    <Check className="w-5 h-5" />
                  ) : existingResponse.status === 'declined' ? (
                    <X className="w-5 h-5" />
                  ) : (
                    <HelpCircle className="w-5 h-5" />
                  )}
                  <span className="font-medium">
                    {existingResponse.status === 'accepted'
                      ? t('attending')
                      : existingResponse.status === 'declined'
                      ? t('notAttending')
                      : t('maybe')}
                  </span>
                </div>
                <p className="text-slate-500 mt-2">
                  {t('responseRecorded')}
                </p>
              </div>
            ) : (
              <>
                {/* Personalized greeting if guest invite exists */}
                {guestInvite && (
                  <div className="text-center mb-4">
                    <p className="text-lg text-slate-700">
                      {locale === 'ar'
                        ? `مرحباً ${guestInvite.contactName} 👋`
                        : `Welcome ${guestInvite.contactName} 👋`}
                    </p>
                  </div>
                )}

                <h2 className="text-lg font-semibold text-slate-900 text-center mb-4">
                  {t('title')}
                </h2>

                {!showRSVP ? (
                  <div className="grid grid-cols-3 gap-3">
                    <button
                      onClick={() => {
                        setRsvpStatus('accepted');
                        setShowRSVP(true);
                      }}
                      className="flex flex-col items-center gap-2 p-4 rounded-xl bg-green-50 hover:bg-green-100 text-green-700 transition-colors"
                    >
                      <Check className="w-8 h-8" />
                      <span className="font-medium">{t('attending')}</span>
                    </button>
                    <button
                      onClick={() => {
                        setRsvpStatus('maybe');
                        setShowRSVP(true);
                      }}
                      className="flex flex-col items-center gap-2 p-4 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-700 transition-colors"
                    >
                      <HelpCircle className="w-8 h-8" />
                      <span className="font-medium">{t('maybe')}</span>
                    </button>
                    <button
                      onClick={() => {
                        setRsvpStatus('declined');
                        setShowRSVP(true);
                      }}
                      className="flex flex-col items-center gap-2 p-4 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 transition-colors"
                    >
                      <X className="w-8 h-8" />
                      <span className="font-medium">{t('notAttending')}</span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {/* Only show name input if NO guest invite (anonymous RSVP) */}
                    {!guestInvite && (
                      <div>
                        <input
                          type="text"
                          placeholder={locale === 'ar' ? 'اسمك' : 'Your name'}
                          value={guestName}
                          onChange={(e) => setGuestName(e.target.value)}
                          className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                        />
                      </div>
                    )}

                    {rsvpStatus === 'accepted' && (
                      <div>
                        <label className="block text-sm text-slate-600 mb-1">
                          {t('guestCount')}
                        </label>
                        <input
                          type="number"
                          min={1}
                          max={10}
                          value={guestCount}
                          onChange={(e) => setGuestCount(Number(e.target.value))}
                          className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                        />
                      </div>
                    )}

                    <textarea
                      placeholder={locale === 'ar' ? 'رسالة اختيارية...' : 'Optional message...'}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={3}
                      className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 resize-none"
                    />

                    <div className="flex items-center gap-3">
                      <Button
                        variant="secondary"
                        className="flex-1"
                        onClick={() => setShowRSVP(false)}
                      >
                        {locale === 'ar' ? 'رجوع' : 'Back'}
                      </Button>
                      <Button
                        className="flex-1"
                        onClick={handleRSVP}
                        loading={submitting}
                      >
                        {locale === 'ar' ? 'تأكيد' : 'Confirm'}
                      </Button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* Actions */}
        <div className="grid grid-cols-2 gap-4">
          {/* Add to Calendar */}
          <div className="bg-white rounded-xl shadow-lg p-4">
            <h3 className="font-medium text-slate-900 mb-3 flex items-center gap-2">
              <CalendarPlus className="w-5 h-5 text-indigo-600" />
              {t('addToCalendar')}
            </h3>
            <div className="space-y-2">
              <button
                onClick={() => handleAddToCalendar('google')}
                className="w-full py-2 px-3 text-sm bg-slate-50 hover:bg-slate-100 rounded-lg text-slate-700"
              >
                {t('googleCalendar')}
              </button>
              <button
                onClick={() => handleAddToCalendar('apple')}
                className="w-full py-2 px-3 text-sm bg-slate-50 hover:bg-slate-100 rounded-lg text-slate-700"
              >
                {t('appleCalendar')}
              </button>
              <button
                onClick={() => handleAddToCalendar('outlook')}
                className="w-full py-2 px-3 text-sm bg-slate-50 hover:bg-slate-100 rounded-lg text-slate-700"
              >
                {t('outlookCalendar')}
              </button>
            </div>
          </div>

          {/* Send Message / Share */}
          <div className="bg-white rounded-xl shadow-lg p-4 space-y-3">
            {invitation.settings.allowMessages && (
              <Button
                variant="secondary"
                className="w-full"
                icon={<Heart className="w-4 h-4" />}
                onClick={() => setShowMessage(true)}
              >
                {locale === 'ar' ? 'إرسال تهنئة' : 'Send Wishes'}
              </Button>
            )}
            <Button
              variant="secondary"
              className="w-full"
              icon={<Share2 className="w-4 h-4" />}
              onClick={handleShare}
            >
              {locale === 'ar' ? 'مشاركة' : 'Share'}
            </Button>
          </div>
        </div>

        {/* Special Links */}
        {(invitation.links.congratulations || invitation.links.apology || invitation.links.support) && (
          <div className="bg-white rounded-xl shadow-lg p-4 flex flex-wrap gap-2">
            {invitation.links.congratulations && (
              <a
                href={invitation.links.congratulations}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2 px-4 text-center bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors"
              >
                {locale === 'ar' ? 'رابط التهاني' : 'Congratulations'}
              </a>
            )}
            {invitation.links.apology && (
              <a
                href={invitation.links.apology}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2 px-4 text-center bg-amber-50 text-amber-700 rounded-lg hover:bg-amber-100 transition-colors"
              >
                {locale === 'ar' ? 'رابط الاعتذار' : 'Apology'}
              </a>
            )}
            {invitation.links.support && (
              <a
                href={invitation.links.support}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2 px-4 text-center bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors"
              >
                {locale === 'ar' ? 'رابط الدعم' : 'Support'}
              </a>
            )}
          </div>
        )}

        {/* Guest Ticket QR Code - Only shown for personalized invitations */}
        {guestCode && guestInvite && (
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Ticket className="w-6 h-6 text-indigo-600" />
                <h3 className="text-lg font-semibold text-slate-900">
                  {locale === 'ar' ? 'تذكرة الدخول' : 'Entry Ticket'}
                </h3>
              </div>

              {/* Guest name displayed prominently above QR */}
              <div className="mb-4 px-6 py-3 bg-indigo-50 rounded-lg">
                <p className="text-lg font-semibold text-indigo-900 text-center">{guestInvite.contactName}</p>
                <p className="text-xs text-indigo-600 mt-1 text-center">
                  {locale === 'ar' ? 'رمز الضيف:' : 'Guest Code:'} {guestCode}
                </p>
              </div>

              {/* QR Code */}
              <div className="p-4 bg-white rounded-xl border-2 border-indigo-100">
                <QRCodeSVG
                  value={JSON.stringify({
                    type: 'guest_ticket',
                    invitationId: invitation.id,
                    shortCode: shortCode,
                    guestCode: guestCode,
                    guestName: guestInvite.contactName,
                    contactId: guestInvite.contactId,
                  })}
                  size={180}
                  level="M"
                  includeMargin={false}
                />
              </div>

              <p className="text-sm text-slate-500 mt-4 text-center">
                {locale === 'ar'
                  ? 'أظهر هذا الرمز عند الوصول للتسجيل'
                  : 'Show this code at arrival for check-in'}
              </p>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="text-center text-sm text-slate-500 pb-8">
          <p>
            {locale === 'ar' ? 'تم الإنشاء بواسطة' : 'Created with'}{' '}
            <a
              href="/"
              className="text-indigo-600 hover:underline font-medium"
            >
              Invitify
            </a>
          </p>
        </div>
      </div>

      {/* Send Message Modal */}
      {showMessage && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-md p-6 space-y-4">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-indigo-600" />
              {locale === 'ar' ? 'إرسال رسالة' : 'Send Message'}
            </h2>
            <input
              type="text"
              placeholder={locale === 'ar' ? 'اسمك (اختياري)' : 'Your name (optional)'}
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
            <textarea
              placeholder={locale === 'ar' ? 'اكتب رسالتك أو تهنئتك...' : 'Write your message or wishes...'}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 resize-none"
            />
            <div className="flex items-center gap-3">
              <Button
                variant="secondary"
                className="flex-1"
                onClick={() => setShowMessage(false)}
              >
                {locale === 'ar' ? 'إلغاء' : 'Cancel'}
              </Button>
              <Button
                className="flex-1"
                icon={<Send className="w-4 h-4" />}
                onClick={handleSendMessage}
                loading={submitting}
              >
                {locale === 'ar' ? 'إرسال' : 'Send'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
