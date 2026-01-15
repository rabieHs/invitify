'use client';

import React, { useState, useEffect } from 'react';
import {
  X,
  Search,
  Check,
  Users,
  Send,
  MessageCircle,
  Mail,
  Phone,
  Globe,
  Minus,
  Plus,
} from 'lucide-react';
import { collection, query, where, getDocs, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/Button';
import { generateShortCode } from '@/lib/utils';
import { getInvitationUrl } from '@/lib/url';
import { ContactGender } from '@/types';
import toast from 'react-hot-toast';

interface Contact {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  gender?: ContactGender;
}

interface ContactWithSeats extends Contact {
  allocatedSeats: number;
}

interface SendToContactsDialogProps {
  locale: string;
  invitationId: string;
  shortCode: string;
  title: string;
  welcomeMessage?: string;
  eventDate?: string;
  eventTime?: string;
  eventVenue?: string;
  onClose: () => void;
}

type SendMethod = 'whatsapp' | 'sms' | 'email';
type MessageLanguage = 'ar' | 'en' | 'fr' | 'es';

const languageNames: Record<MessageLanguage, string> = {
  ar: 'العربية',
  en: 'English',
  fr: 'Français',
  es: 'Español',
};

// Get greeting based on gender and language
const getGreeting = (gender: ContactGender | undefined, name: string, lang: MessageLanguage): string => {
  const greetings: Record<MessageLanguage, Record<string, string>> = {
    ar: {
      male: `السيد / ${name}`,
      female: `السيدة / ${name}`,
      other: `الأخ/الأخت ${name}`,
    },
    en: {
      male: `Mr. ${name}`,
      female: `Mrs. ${name}`,
      other: `Dear ${name}`,
    },
    fr: {
      male: `M. ${name}`,
      female: `Mme ${name}`,
      other: `Cher(e) ${name}`,
    },
    es: {
      male: `Sr. ${name}`,
      female: `Sra. ${name}`,
      other: `Estimado/a ${name}`,
    },
  };

  return greetings[lang][gender || 'other'];
};

// Format date based on language
const formatDate = (dateStr: string, lang: MessageLanguage): string => {
  const date = new Date(dateStr);
  const localeMap: Record<MessageLanguage, string> = {
    ar: 'ar-SA',
    en: 'en-US',
    fr: 'fr-FR',
    es: 'es-ES',
  };

  // Get day name
  const dayName = date.toLocaleDateString(localeMap[lang], { weekday: 'long' });

  // Format: Day DD-MM-YYYY
  const day = date.getDate();
  const month = date.getMonth() + 1;
  const year = date.getFullYear();

  if (lang === 'ar') {
    return `يوم ${dayName} الموافق ${day}-${month}-${year}`;
  } else if (lang === 'fr') {
    return `${dayName} ${day}-${month}-${year}`;
  } else if (lang === 'es') {
    return `${dayName} ${day}-${month}-${year}`;
  } else {
    return `${dayName}, ${month}-${day}-${year}`;
  }
};

// Get seat allocation text
const getSeatsText = (seats: number, lang: MessageLanguage): string => {
  const texts: Record<MessageLanguage, (n: number) => string> = {
    ar: (n) => `عدد الدعوات المخصصة لكم (${n}) ${n === 1 ? 'دعوة شخصية' : 'دعوات'}`,
    en: (n) => `Number of allocated invitations: (${n}) ${n === 1 ? 'personal invitation' : 'invitations'}`,
    fr: (n) => `Nombre d'invitations attribuées: (${n}) ${n === 1 ? 'invitation personnelle' : 'invitations'}`,
    es: (n) => `Número de invitaciones asignadas: (${n}) ${n === 1 ? 'invitación personal' : 'invitaciones'}`,
  };
  return texts[lang](seats);
};

// Get RSVP instruction text
const getRsvpText = (lang: MessageLanguage): string => {
  const texts: Record<MessageLanguage, string> = {
    ar: 'يرجى تأكيد الحضور أو الاعتذار من خلال الرابط أدناه',
    en: 'Please confirm your attendance or send your apologies through the link below',
    fr: 'Veuillez confirmer votre présence ou envoyer vos excuses via le lien ci-dessous',
    es: 'Por favor confirme su asistencia o envíe sus disculpas a través del enlace a continuación',
  };
  return texts[lang];
};

export function SendToContactsDialog({
  locale,
  invitationId,
  shortCode,
  title,
  welcomeMessage,
  eventDate,
  eventTime,
  eventVenue,
  onClose,
}: SendToContactsDialogProps) {
  const { user } = useAuth();
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedContacts, setSelectedContacts] = useState<Map<string, ContactWithSeats>>(new Map());
  const [sendMethod, setSendMethod] = useState<SendMethod>('whatsapp');
  const [messageLanguage, setMessageLanguage] = useState<MessageLanguage>(locale as MessageLanguage || 'ar');
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);

  // Generate message for a specific contact with their unique link
  const getMessageForContact = (contact: ContactWithSeats, guestCode?: string) => {
    const contactUrl = getInvitationUrl(shortCode, guestCode);
    const lang = messageLanguage;

    // Build message parts
    const parts: string[] = [];

    // 1. Greeting with Mr./Mrs.
    parts.push(getGreeting(contact.gender, contact.name, lang));

    // 2. Empty line for spacing
    parts.push('');

    // 3. Welcome message (the main invitation content)
    if (welcomeMessage) {
      parts.push(welcomeMessage);
    }

    // 4. Event details (date, time, venue) - well formatted
    if (eventDate || eventTime || eventVenue) {
      parts.push(''); // spacing

      if (eventDate) {
        parts.push(formatDate(eventDate, lang));
      }
      if (eventTime) {
        const timeLabel = lang === 'ar' ? 'الساعة' : lang === 'fr' ? 'à' : lang === 'es' ? 'a las' : 'at';
        parts.push(`${timeLabel} ${eventTime}`);
      }
      if (eventVenue) {
        const venueLabel = lang === 'ar' ? 'في' : lang === 'fr' ? 'à' : lang === 'es' ? 'en' : 'at';
        parts.push(`${venueLabel} ${eventVenue}`);
      }
    }

    // 5. Allocated seats (sender decides)
    parts.push(''); // spacing
    parts.push(getSeatsText(contact.allocatedSeats, lang));

    // 6. RSVP instruction
    parts.push(''); // spacing
    parts.push(getRsvpText(lang));

    // 7. Link
    parts.push(''); // spacing
    parts.push(contactUrl);

    return parts.join('\n');
  };

  useEffect(() => {
    if (user) {
      fetchContacts();
    }
  }, [user]);

  const fetchContacts = async () => {
    if (!user) return;
    try {
      const q = query(
        collection(db, 'contacts'),
        where('userId', '==', user.uid)
      );
      const snapshot = await getDocs(q);
      const contactsData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Contact[];
      setContacts(contactsData);
    } catch (error) {
      console.error('Error fetching contacts:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleContact = (contact: Contact) => {
    const newSelected = new Map(selectedContacts);
    if (newSelected.has(contact.id)) {
      newSelected.delete(contact.id);
    } else {
      newSelected.set(contact.id, { ...contact, allocatedSeats: 1 });
    }
    setSelectedContacts(newSelected);
  };

  const updateSeats = (contactId: string, delta: number) => {
    const newSelected = new Map(selectedContacts);
    const contact = newSelected.get(contactId);
    if (contact) {
      const newSeats = Math.max(1, Math.min(10, contact.allocatedSeats + delta));
      newSelected.set(contactId, { ...contact, allocatedSeats: newSeats });
      setSelectedContacts(newSelected);
    }
  };

  const toggleSelectAll = () => {
    const validContacts = filteredContacts.filter((c) => {
      if (sendMethod === 'email') return !!c.email;
      if (sendMethod === 'whatsapp' || sendMethod === 'sms') return !!c.phone;
      return true;
    });

    if (selectedContacts.size === validContacts.length) {
      setSelectedContacts(new Map());
    } else {
      const newSelected = new Map<string, ContactWithSeats>();
      validContacts.forEach((c) => {
        newSelected.set(c.id, { ...c, allocatedSeats: 1 });
      });
      setSelectedContacts(newSelected);
    }
  };

  const handleSend = async () => {
    if (selectedContacts.size === 0) {
      toast.error(
        locale === 'ar'
          ? 'اختر جهة اتصال واحدة على الأقل'
          : 'Select at least one contact'
      );
      return;
    }

    setSending(true);

    try {
      const selectedContactsList = Array.from(selectedContacts.values());

      // Generate unique guest codes for each contact
      const contactsWithCodes = await Promise.all(
        selectedContactsList.map(async (contact) => {
          // Generate a unique guest code for this contact
          const guestCode = generateShortCode(6);

          // Store the guest invite in Firestore with allocated seats
          await addDoc(collection(db, 'invitationGuests'), {
            invitationId,
            shortCode,
            guestCode,
            contactId: contact.id,
            contactName: contact.name,
            contactEmail: contact.email || null,
            contactPhone: contact.phone || null,
            contactGender: contact.gender || null,
            allocatedSeats: contact.allocatedSeats,
            method: sendMethod,
            messageLanguage,
            status: 'pending', // pending, accepted, declined, maybe
            sentAt: serverTimestamp(),
            userId: user?.uid,
          });

          return { ...contact, guestCode };
        })
      );

      // Open the share dialog for each contact based on method
      if (sendMethod === 'whatsapp') {
        // For WhatsApp, we open the first contact and let user continue
        const firstContact = contactsWithCodes.find((c) => c.phone);
        if (firstContact?.phone) {
          const phone = firstContact.phone.replace(/\D/g, '');
          const message = getMessageForContact(firstContact, firstContact.guestCode);
          const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
          window.open(url, '_blank');
        }

        // Show instructions for remaining contacts
        if (contactsWithCodes.length > 1) {
          toast(
            locale === 'ar'
              ? `يرجى إرسال الدعوات للباقين يدوياً (${contactsWithCodes.length - 1} جهة اتصال)`
              : `Please send invitations to remaining ${contactsWithCodes.length - 1} contacts manually`,
            { icon: 'ℹ️', duration: 5000 }
          );
        }
      } else if (sendMethod === 'sms') {
        // For SMS, we can only open one at a time with unique links
        const firstContact = contactsWithCodes.find((c) => c.phone);
        if (firstContact?.phone) {
          const message = getMessageForContact(firstContact, firstContact.guestCode);
          const url = `sms:${firstContact.phone}?body=${encodeURIComponent(message)}`;
          window.open(url, '_blank');
        }

        if (contactsWithCodes.length > 1) {
          toast(
            locale === 'ar'
              ? `يرجى إرسال الدعوات للباقين يدوياً (${contactsWithCodes.length - 1} جهة اتصال)`
              : `Please send invitations to remaining ${contactsWithCodes.length - 1} contacts manually`,
            { icon: 'ℹ️', duration: 5000 }
          );
        }
      } else if (sendMethod === 'email') {
        // For email, we open a single compose window
        const firstContact = contactsWithCodes.find((c) => c.email);
        if (firstContact?.email) {
          const message = getMessageForContact(firstContact, firstContact.guestCode);
          const url = `mailto:${firstContact.email}?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(message)}`;
          window.open(url, '_blank');
        }

        if (contactsWithCodes.length > 1) {
          toast(
            locale === 'ar'
              ? `يرجى إرسال الدعوات للباقين يدوياً (${contactsWithCodes.length - 1} جهة اتصال)`
              : `Please send invitations to remaining ${contactsWithCodes.length - 1} contacts manually`,
            { icon: 'ℹ️', duration: 5000 }
          );
        }
      }

      toast.success(
        locale === 'ar'
          ? `تم تسجيل ${selectedContacts.size} دعوة`
          : `${selectedContacts.size} invitations created`
      );

      onClose();
    } catch (error) {
      console.error('Error sending invitations:', error);
      toast.error(
        locale === 'ar'
          ? 'حدث خطأ أثناء الإرسال'
          : 'Error sending invitations'
      );
    } finally {
      setSending(false);
    }
  };

  const filteredContacts = contacts.filter((contact) => {
    const matchesSearch =
      contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contact.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contact.phone?.includes(searchQuery);

    return matchesSearch;
  });

  const getContactAvailability = (contact: Contact) => {
    if (sendMethod === 'email') return !!contact.email;
    if (sendMethod === 'whatsapp' || sendMethod === 'sms') return !!contact.phone;
    return true;
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl w-full max-w-lg max-h-[85vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">
            {locale === 'ar' ? 'إرسال لجهات الاتصال' : 'Send to Contacts'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-lg"
          >
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        {/* Language Selector */}
        <div className="p-4 border-b border-slate-200">
          <p className="text-sm font-medium text-slate-700 mb-2">
            {locale === 'ar' ? 'لغة الرسالة' : 'Message Language'}
          </p>
          <div className="relative">
            <button
              onClick={() => setShowLanguageMenu(!showLanguageMenu)}
              className="w-full flex items-center justify-between px-4 py-2.5 border border-slate-200 rounded-lg hover:border-indigo-300 transition-colors"
            >
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-indigo-600" />
                <span className="font-medium">{languageNames[messageLanguage]}</span>
              </div>
              <span className="text-slate-400">▼</span>
            </button>

            {showLanguageMenu && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setShowLanguageMenu(false)}
                />
                <div className="absolute top-full mt-1 w-full bg-white rounded-lg shadow-lg border border-slate-200 py-1 z-50">
                  {(Object.keys(languageNames) as MessageLanguage[]).map((lang) => (
                    <button
                      key={lang}
                      onClick={() => {
                        setMessageLanguage(lang);
                        setShowLanguageMenu(false);
                      }}
                      className={`w-full px-4 py-2 text-start hover:bg-slate-50 transition-colors ${
                        lang === messageLanguage
                          ? 'text-indigo-600 bg-indigo-50 font-medium'
                          : 'text-slate-700'
                      }`}
                    >
                      {languageNames[lang]}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Send Method Selector */}
        <div className="p-4 border-b border-slate-200">
          <p className="text-sm font-medium text-slate-700 mb-2">
            {locale === 'ar' ? 'طريقة الإرسال' : 'Send Method'}
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSendMethod('whatsapp')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg transition-colors ${
                sendMethod === 'whatsapp'
                  ? 'bg-green-100 text-green-700 border-2 border-green-500'
                  : 'bg-slate-100 text-slate-600 border-2 border-transparent'
              }`}
            >
              <MessageCircle className="w-4 h-4" />
              <span className="text-sm font-medium">WhatsApp</span>
            </button>
            <button
              onClick={() => setSendMethod('sms')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg transition-colors ${
                sendMethod === 'sms'
                  ? 'bg-slate-600 text-white border-2 border-slate-700'
                  : 'bg-slate-100 text-slate-600 border-2 border-transparent'
              }`}
            >
              <Phone className="w-4 h-4" />
              <span className="text-sm font-medium">SMS</span>
            </button>
            <button
              onClick={() => setSendMethod('email')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg transition-colors ${
                sendMethod === 'email'
                  ? 'bg-red-100 text-red-700 border-2 border-red-500'
                  : 'bg-slate-100 text-slate-600 border-2 border-transparent'
              }`}
            >
              <Mail className="w-4 h-4" />
              <span className="text-sm font-medium">Email</span>
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="p-4 border-b border-slate-200">
          <div className="relative">
            <Search className="absolute start-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder={
                locale === 'ar' ? 'بحث في جهات الاتصال...' : 'Search contacts...'
              }
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full ps-10 pe-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Contacts List */}
        <div className="flex-1 overflow-y-auto p-4">
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-indigo-600"></div>
            </div>
          ) : filteredContacts.length === 0 ? (
            <div className="text-center py-8">
              <Users className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-500">
                {locale === 'ar'
                  ? 'لا توجد جهات اتصال'
                  : 'No contacts found'}
              </p>
            </div>
          ) : (
            <>
              {/* Select All */}
              <button
                onClick={toggleSelectAll}
                className="w-full flex items-center gap-3 p-3 mb-2 rounded-lg hover:bg-slate-50 transition-colors"
              >
                <div
                  className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                    selectedContacts.size === filteredContacts.filter(getContactAvailability).length
                      ? 'bg-indigo-600 border-indigo-600'
                      : 'border-slate-300'
                  }`}
                >
                  {selectedContacts.size === filteredContacts.filter(getContactAvailability).length && (
                    <Check className="w-3 h-3 text-white" />
                  )}
                </div>
                <span className="text-sm font-medium text-slate-700">
                  {locale === 'ar' ? 'تحديد الكل' : 'Select All'}
                </span>
              </button>

              <div className="space-y-1">
                {filteredContacts.map((contact) => {
                  const isAvailable = getContactAvailability(contact);
                  const isSelected = selectedContacts.has(contact.id);
                  const selectedContact = selectedContacts.get(contact.id);

                  return (
                    <div
                      key={contact.id}
                      className={`rounded-lg transition-colors ${
                        isAvailable ? '' : 'opacity-50'
                      } ${isSelected ? 'bg-indigo-50' : ''}`}
                    >
                      <button
                        onClick={() => isAvailable && toggleContact(contact)}
                        disabled={!isAvailable}
                        className={`w-full flex items-center gap-3 p-3 ${
                          isAvailable ? 'hover:bg-slate-50' : 'cursor-not-allowed'
                        }`}
                      >
                        <div
                          className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                            isSelected
                              ? 'bg-indigo-600 border-indigo-600'
                              : 'border-slate-300'
                          }`}
                        >
                          {isSelected && <Check className="w-3 h-3 text-white" />}
                        </div>
                        <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center">
                          <span className="text-indigo-600 font-medium">
                            {contact.name.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div className="flex-1 text-start">
                          <p className="font-medium text-slate-900">
                            {contact.name}
                            {contact.gender && (
                              <span className="text-xs text-slate-400 ms-2">
                                ({contact.gender === 'male' ? (locale === 'ar' ? 'ذكر' : 'M') : contact.gender === 'female' ? (locale === 'ar' ? 'أنثى' : 'F') : ''})
                              </span>
                            )}
                          </p>
                          <p className="text-sm text-slate-500">
                            {sendMethod === 'email'
                              ? contact.email || (locale === 'ar' ? 'لا يوجد بريد' : 'No email')
                              : contact.phone || (locale === 'ar' ? 'لا يوجد هاتف' : 'No phone')}
                          </p>
                        </div>
                      </button>

                      {/* Seats allocation - only show when selected */}
                      {isSelected && selectedContact && (
                        <div className="px-3 pb-3 flex items-center justify-between">
                          <span className="text-sm text-slate-600">
                            {locale === 'ar' ? 'عدد الدعوات:' : 'Allocated seats:'}
                          </span>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                updateSeats(contact.id, -1);
                              }}
                              className="w-8 h-8 rounded-full bg-slate-200 hover:bg-slate-300 flex items-center justify-center transition-colors"
                            >
                              <Minus className="w-4 h-4 text-slate-600" />
                            </button>
                            <span className="w-8 text-center font-semibold text-indigo-600">
                              {selectedContact.allocatedSeats}
                            </span>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                updateSeats(contact.id, 1);
                              }}
                              className="w-8 h-8 rounded-full bg-slate-200 hover:bg-slate-300 flex items-center justify-center transition-colors"
                            >
                              <Plus className="w-4 h-4 text-slate-600" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 flex items-center justify-between">
          <p className="text-sm text-slate-500">
            {locale === 'ar'
              ? `${selectedContacts.size} محدد`
              : `${selectedContacts.size} selected`}
          </p>
          <div className="flex items-center gap-2">
            <Button variant="secondary" onClick={onClose}>
              {locale === 'ar' ? 'إلغاء' : 'Cancel'}
            </Button>
            <Button
              icon={<Send className="w-4 h-4" />}
              onClick={handleSend}
              loading={sending}
              disabled={selectedContacts.size === 0}
            >
              {locale === 'ar' ? 'إرسال' : 'Send'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
