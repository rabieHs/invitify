'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import {
  X,
  Copy,
  Check,
  MessageCircle,
  Mail,
  Phone,
  Send,
  Share2,
  Users,
  Link2,
  QrCode,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import toast from 'react-hot-toast';
import { QRCodeSVG } from 'qrcode.react';
import { getInvitationUrl } from '@/lib/url';

interface ShareDialogProps {
  locale: string;
  invitationId: string;
  shortCode: string;
  title: string;
  welcomeMessage?: string;
  onClose: () => void;
  onSendToContacts?: () => void;
}

const shareOptions = [
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    nameAr: 'واتساب',
    icon: MessageCircle,
    color: 'bg-green-500',
    getUrl: (url: string, text: string) =>
      `https://wa.me/?text=${encodeURIComponent(`${text}\n\n${url}`)}`,
  },
  {
    id: 'telegram',
    name: 'Telegram',
    nameAr: 'تيليجرام',
    icon: Send,
    color: 'bg-blue-500',
    getUrl: (url: string, text: string) =>
      `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
  },
  {
    id: 'sms',
    name: 'SMS',
    nameAr: 'رسالة نصية',
    icon: Phone,
    color: 'bg-slate-600',
    getUrl: (url: string, text: string) =>
      `sms:?body=${encodeURIComponent(`${text}\n\n${url}`)}`,
  },
  {
    id: 'email',
    name: 'Email',
    nameAr: 'بريد إلكتروني',
    icon: Mail,
    color: 'bg-red-500',
    getUrl: (url: string, text: string, title: string) =>
      `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`${text}\n\n${url}`)}`,
  },
  {
    id: 'messenger',
    name: 'Messenger',
    nameAr: 'ماسنجر',
    icon: MessageCircle,
    color: 'bg-blue-600',
    getUrl: (url: string) =>
      `https://www.facebook.com/dialog/send?link=${encodeURIComponent(url)}&app_id=936619743392459&redirect_uri=${encodeURIComponent(url)}`,
  },
  {
    id: 'x',
    name: 'X (Twitter)',
    nameAr: 'إكس (تويتر)',
    icon: Share2,
    color: 'bg-black',
    getUrl: (url: string, text: string) =>
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
  },
];

export function ShareDialog({
  locale,
  invitationId,
  shortCode,
  title,
  welcomeMessage,
  onClose,
  onSendToContacts,
}: ShareDialogProps) {
  const [copied, setCopied] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const t = useTranslations('sharing');
  const tInvitation = useTranslations('invitation');

  const shareUrl = getInvitationUrl(shortCode);
  // Use creator's welcome message if provided, otherwise use default text
  // Note: Avoid apostrophe in "You're" as it can cause URL encoding issues
  const shareText = welcomeMessage
    ? `${title}\n\n${welcomeMessage}`
    : `${t('youAreInvited')} ${title}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      toast.success(t('linkCopied'));
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error(t('copyFailed'));
    }
  };

  const handleShare = (option: typeof shareOptions[0]) => {
    const url = option.getUrl(shareUrl, shareText, title);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text: shareText,
          url: shareUrl,
        });
      } catch (error) {
        if ((error as Error).name !== 'AbortError') {
          console.error('Error sharing:', error);
        }
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl w-full max-w-md overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">
            {tInvitation('shareInvitation')}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-lg"
          >
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        <div className="p-4 space-y-4">
          {/* Link Copy */}
          <div className="flex items-center gap-2">
            <div className="flex-1 p-3 bg-slate-100 rounded-lg text-sm text-slate-600 truncate">
              {shareUrl}
            </div>
            <button
              onClick={handleCopyLink}
              className={`p-3 rounded-lg transition-colors ${
                copied
                  ? 'bg-green-100 text-green-600'
                  : 'bg-indigo-100 text-indigo-600 hover:bg-indigo-200'
              }`}
            >
              {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
            </button>
          </div>

          {/* QR Code Toggle */}
          <button
            onClick={() => setShowQR(!showQR)}
            className="w-full flex items-center justify-center gap-2 py-3 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
          >
            <QrCode className="w-5 h-5 text-slate-600" />
            <span className="text-slate-700">
              {showQR ? t('hideQrCode') : t('showQrCode')}
            </span>
          </button>

          {/* QR Code */}
          {showQR && (
            <div className="flex justify-center p-4 bg-white border border-slate-200 rounded-lg">
              <QRCodeSVG
                value={shareUrl}
                size={180}
                level="H"
                includeMargin
                style={{ borderRadius: '8px' }}
              />
            </div>
          )}

          {/* Share Options */}
          <div>
            <p className="text-sm font-medium text-slate-700 mb-3">
              {t('shareVia')}
            </p>
            <div className="grid grid-cols-3 gap-3">
              {shareOptions.map((option) => (
                <button
                  key={option.id}
                  onClick={() => handleShare(option)}
                  className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <div className={`p-3 rounded-full ${option.color}`}>
                    <option.icon className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xs text-slate-600">
                    {locale === 'ar' ? option.nameAr : option.name}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Native Share Button (Mobile) */}
          {typeof navigator !== 'undefined' && 'share' in navigator && (
            <Button
              variant="secondary"
              className="w-full"
              icon={<Share2 className="w-4 h-4" />}
              onClick={handleNativeShare}
            >
              {t('moreOptions')}
            </Button>
          )}

          {/* Send to Contacts */}
          {onSendToContacts && (
            <Button
              className="w-full"
              icon={<Users className="w-4 h-4" />}
              onClick={onSendToContacts}
            >
              {t('sendToContacts')}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
