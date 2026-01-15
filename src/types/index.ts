import { Timestamp } from 'firebase/firestore';

// Supported languages
export type Language = 'ar' | 'en' | 'fr' | 'es';

// Localized text for multiple languages
export interface LocalizedText {
  ar: string;
  en: string;
  fr: string;
  es: string;
}

// User types
export type UserRole = 'free' | 'premium' | 'business' | 'admin';

export interface User {
  id: string;
  email: string;
  displayName: string;
  photoURL?: string;
  phone?: string;
  phoneNumber?: string;
  role: UserRole;
  language: Language;
  country?: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  subscription?: {
    packageId: string;
    planId: string;
    billingCycle: 'monthly' | 'yearly';
    status: 'active' | 'cancelled' | 'expired';
    startDate: Timestamp;
    endDate: Timestamp;
    isActive: boolean;
  };
  stats: {
    invitationsCreated: number;
    invitationsSent: number;
    totalResponses: number;
  };
}

// Contact types
export type ContactGender = 'male' | 'female' | 'other';

export interface Contact {
  id: string;
  userId: string;
  name: string;
  phone?: string;
  email?: string;
  gender?: ContactGender;
  groupIds: string[];
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface ContactGroup {
  id: string;
  userId: string;
  name: string;
  color: string;
  contactCount: number;
  createdAt: Timestamp;
}

// Category and Event types
export interface Category {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  icon: string;
  color: string;
  order: number;
  isActive: boolean;
}

export interface EventType {
  id: string;
  categoryId: string;
  name: LocalizedText;
  description: LocalizedText;
  icon?: string;
  defaultTemplateIds: string[];
  isActive: boolean;
}

// Holiday/Occasion types
export interface Holiday {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  date: string; // Format: MM-DD for recurring, YYYY-MM-DD for specific
  isRecurring: boolean;
  countries: string[]; // ISO country codes, empty means global
  categoryId: string;
  eventTypeId: string;
  templateIds: string[];
  isGlobal: boolean;
}

// Template and Design types
export interface Template {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  categoryId: string;
  eventTypeId?: string;
  thumbnailUrl: string;
  designData: DesignData;
  isPremium: boolean;
  isActive: boolean;
  usageCount: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface DesignData {
  width: number;
  height: number;
  backgroundColor: string;
  backgroundImage?: string;
  elements: DesignElement[];
  animations?: AnimationData[];
  audio?: AudioData;
}

export type DesignElementType = 'text' | 'image' | 'shape' | 'icon' | 'sticker' | 'logo' | 'qrcode';

export interface DesignElement {
  id: string;
  type: DesignElementType;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  opacity: number;
  zIndex: number;
  locked: boolean;
  data: TextElementData | ImageElementData | ShapeElementData | IconElementData;
}

export interface TextElementData {
  text: string;
  fontFamily: string;
  fontSize: number;
  fontWeight: 'normal' | 'bold';
  fontStyle: 'normal' | 'italic';
  textAlign: 'left' | 'center' | 'right';
  color: string;
  lineHeight: number;
  letterSpacing: number;
  textDecoration?: 'none' | 'underline' | 'line-through';
  shadow?: ShadowData;
}

export interface ImageElementData {
  src: string;
  alt?: string;
  fit: 'contain' | 'cover' | 'fill';
  filters?: ImageFilters;
  borderRadius?: number;
  border?: BorderData;
  shadow?: ShadowData;
}

export interface ShapeElementData {
  shapeType: 'rectangle' | 'circle' | 'triangle' | 'line' | 'polygon';
  fill: string;
  stroke?: string;
  strokeWidth?: number;
  borderRadius?: number;
  shadow?: ShadowData;
}

export interface IconElementData {
  iconName: string;
  iconSet: string;
  color: string;
  size: number;
}

export interface ShadowData {
  color: string;
  blur: number;
  offsetX: number;
  offsetY: number;
}

export interface BorderData {
  color: string;
  width: number;
  style: 'solid' | 'dashed' | 'dotted';
}

export interface ImageFilters {
  brightness?: number;
  contrast?: number;
  saturation?: number;
  blur?: number;
  grayscale?: boolean;
  sepia?: boolean;
}

export interface AnimationData {
  elementId: string;
  type: 'fadeIn' | 'slideIn' | 'zoomIn' | 'bounce' | 'rotate' | 'pulse';
  direction?: 'left' | 'right' | 'top' | 'bottom';
  duration: number;
  delay: number;
  easing: 'linear' | 'easeIn' | 'easeOut' | 'easeInOut';
}

export interface AudioData {
  src: string;
  name: string;
  autoplay: boolean;
  loop: boolean;
  volume: number;
}

// Invitation types
export type InvitationStatus = 'draft' | 'published' | 'expired' | 'cancelled';

export interface Invitation {
  id: string;
  userId: string;
  title: string;
  categoryId: string;
  eventTypeId: string;
  templateId?: string;
  designData: DesignData;
  coverDesignData?: DesignData; // Optional cover design

  // Event details
  eventDetails: {
    date: Timestamp;
    endDate?: Timestamp;
    time?: string;
    endTime?: string;
    venue?: string;
    address?: string;
    city?: string;
    country?: string;
    locationUrl?: string; // Google Maps link
    isOnline?: boolean;
    onlineLink?: string;
  };

  // Contact information
  contactInfo: {
    phone?: string;
    email?: string;
    whatsapp?: string;
  };

  // Links
  links: {
    congratulations?: string; // تهاني
    apology?: string; // اعتذار
    support?: string; // دعم للمناسبة
  };

  // Settings
  settings: {
    allowRSVP: boolean;
    allowMessages: boolean;
    showGuestCount: boolean;
    requireAuth: boolean;
    expiryDate?: Timestamp;
    maxGuests?: number;
    language: Language;
  };

  // Stats
  stats: {
    views: number;
    accepted: number;
    declined: number;
    pending: number;
    messagesReceived: number;
  };

  status: InvitationStatus;
  shareUrl: string;
  shortCode: string; // Short URL code
  createdAt: Timestamp;
  updatedAt: Timestamp;
  publishedAt?: Timestamp;
}

// Response types
export type ResponseStatus = 'accepted' | 'declined' | 'pending';

export interface InvitationResponse {
  id: string;
  invitationId: string;
  responderId?: string; // User ID if authenticated
  responderName: string;
  responderEmail?: string;
  responderPhone?: string;
  status: ResponseStatus;
  guestCount: number;
  message?: string;
  declineReason?: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface InvitationMessage {
  id: string;
  invitationId: string;
  senderId?: string;
  senderName: string;
  senderEmail?: string;
  message: string;
  type: 'congratulation' | 'apology' | 'general';
  isRead: boolean;
  createdAt: Timestamp;
}

// Business Card types
export interface BusinessCard {
  id: string;
  userId: string;
  designData: DesignData;
  contactInfo: {
    name: string;
    title?: string;
    company?: string;
    phone?: string;
    email?: string;
    website?: string;
    address?: string;
    socialLinks?: {
      linkedin?: string;
      twitter?: string;
      instagram?: string;
      facebook?: string;
    };
  };
  shareUrl: string;
  shortCode: string;
  views: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

// Package/Subscription types
export interface Package {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  features: LocalizedText[];
  price: number;
  currency: string;
  duration: number; // in days, 0 for lifetime
  limits: {
    invitationsPerMonth: number;
    contactsLimit: number;
    storageLimit: number; // in MB
    templatesAccess: 'free' | 'all';
    removeWatermark: boolean;
    customDomain: boolean;
    analytics: boolean;
    prioritySupport: boolean;
  };
  isPopular: boolean;
  isActive: boolean;
  order: number;
}

// Asset types (fonts, stickers, backgrounds, etc.)
export type AssetType = 'font' | 'sticker' | 'background' | 'icon' | 'frame' | 'audio';

export interface Asset {
  id: string;
  type: AssetType;
  name: string;
  url: string;
  thumbnailUrl?: string;
  categoryIds: string[];
  eventTypeIds: string[];
  isPremium: boolean;
  tags: string[];
  createdAt: Timestamp;
}

// Review types
export interface Review {
  id: string;
  userId: string;
  userName: string;
  userPhotoURL?: string;
  rating: number;
  title?: string;
  content: string;
  isApproved: boolean;
  createdAt: Timestamp;
}

// Advertisement types
export interface Advertisement {
  id: string;
  title: string;
  imageUrl: string;
  linkUrl: string;
  placement: 'sidebar' | 'banner' | 'popup';
  startDate: Timestamp;
  endDate: Timestamp;
  isActive: boolean;
  impressions: number;
  clicks: number;
}

// Notification types
export type NotificationType = 'rsvp_accepted' | 'rsvp_declined' | 'new_message' | 'invitation_view';

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  invitationId?: string;
  invitationTitle?: string;
  responseId?: string;
  responderName?: string;
  isRead: boolean;
  createdAt: Timestamp;
}

// Countries list (excluding Israel)
export const COUNTRIES = [
  { code: 'SA', name: { ar: 'السعودية', en: 'Saudi Arabia', fr: 'Arabie Saoudite', es: 'Arabia Saudita' } },
  { code: 'AE', name: { ar: 'الإمارات', en: 'UAE', fr: 'Émirats Arabes Unis', es: 'Emiratos Árabes Unidos' } },
  { code: 'EG', name: { ar: 'مصر', en: 'Egypt', fr: 'Égypte', es: 'Egipto' } },
  { code: 'MA', name: { ar: 'المغرب', en: 'Morocco', fr: 'Maroc', es: 'Marruecos' } },
  { code: 'DZ', name: { ar: 'الجزائر', en: 'Algeria', fr: 'Algérie', es: 'Argelia' } },
  { code: 'TN', name: { ar: 'تونس', en: 'Tunisia', fr: 'Tunisie', es: 'Túnez' } },
  { code: 'JO', name: { ar: 'الأردن', en: 'Jordan', fr: 'Jordanie', es: 'Jordania' } },
  { code: 'LB', name: { ar: 'لبنان', en: 'Lebanon', fr: 'Liban', es: 'Líbano' } },
  { code: 'KW', name: { ar: 'الكويت', en: 'Kuwait', fr: 'Koweït', es: 'Kuwait' } },
  { code: 'QA', name: { ar: 'قطر', en: 'Qatar', fr: 'Qatar', es: 'Catar' } },
  { code: 'BH', name: { ar: 'البحرين', en: 'Bahrain', fr: 'Bahreïn', es: 'Baréin' } },
  { code: 'OM', name: { ar: 'عمان', en: 'Oman', fr: 'Oman', es: 'Omán' } },
  { code: 'IQ', name: { ar: 'العراق', en: 'Iraq', fr: 'Irak', es: 'Irak' } },
  { code: 'SY', name: { ar: 'سوريا', en: 'Syria', fr: 'Syrie', es: 'Siria' } },
  { code: 'PS', name: { ar: 'فلسطين', en: 'Palestine', fr: 'Palestine', es: 'Palestina' } },
  { code: 'YE', name: { ar: 'اليمن', en: 'Yemen', fr: 'Yémen', es: 'Yemen' } },
  { code: 'LY', name: { ar: 'ليبيا', en: 'Libya', fr: 'Libye', es: 'Libia' } },
  { code: 'SD', name: { ar: 'السودان', en: 'Sudan', fr: 'Soudan', es: 'Sudán' } },
  { code: 'US', name: { ar: 'أمريكا', en: 'United States', fr: 'États-Unis', es: 'Estados Unidos' } },
  { code: 'GB', name: { ar: 'بريطانيا', en: 'United Kingdom', fr: 'Royaume-Uni', es: 'Reino Unido' } },
  { code: 'FR', name: { ar: 'فرنسا', en: 'France', fr: 'France', es: 'Francia' } },
  { code: 'DE', name: { ar: 'ألمانيا', en: 'Germany', fr: 'Allemagne', es: 'Alemania' } },
  { code: 'ES', name: { ar: 'إسبانيا', en: 'Spain', fr: 'Espagne', es: 'España' } },
  { code: 'IT', name: { ar: 'إيطاليا', en: 'Italy', fr: 'Italie', es: 'Italia' } },
  { code: 'TR', name: { ar: 'تركيا', en: 'Turkey', fr: 'Turquie', es: 'Turquía' } },
  { code: 'IN', name: { ar: 'الهند', en: 'India', fr: 'Inde', es: 'India' } },
  { code: 'PK', name: { ar: 'باكستان', en: 'Pakistan', fr: 'Pakistan', es: 'Pakistán' } },
  { code: 'ID', name: { ar: 'إندونيسيا', en: 'Indonesia', fr: 'Indonésie', es: 'Indonesia' } },
  { code: 'MY', name: { ar: 'ماليزيا', en: 'Malaysia', fr: 'Malaisie', es: 'Malasia' } },
  { code: 'AU', name: { ar: 'أستراليا', en: 'Australia', fr: 'Australie', es: 'Australia' } },
  { code: 'CA', name: { ar: 'كندا', en: 'Canada', fr: 'Canada', es: 'Canadá' } },
  { code: 'BR', name: { ar: 'البرازيل', en: 'Brazil', fr: 'Brésil', es: 'Brasil' } },
  { code: 'MX', name: { ar: 'المكسيك', en: 'Mexico', fr: 'Mexique', es: 'México' } },
  { code: 'AR', name: { ar: 'الأرجنتين', en: 'Argentina', fr: 'Argentine', es: 'Argentina' } },
  { code: 'ZA', name: { ar: 'جنوب أفريقيا', en: 'South Africa', fr: 'Afrique du Sud', es: 'Sudáfrica' } },
  { code: 'NG', name: { ar: 'نيجيريا', en: 'Nigeria', fr: 'Nigéria', es: 'Nigeria' } },
  { code: 'KE', name: { ar: 'كينيا', en: 'Kenya', fr: 'Kenya', es: 'Kenia' } },
  // Add more countries as needed
] as const;
