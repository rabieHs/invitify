export interface Package {
  id: string;
  name: {
    ar: string;
    en: string;
    fr: string;
    es: string;
  };
  description: {
    ar: string;
    en: string;
    fr: string;
    es: string;
  };
  price: {
    monthly: number;
    yearly: number;
  };
  currency: string;
  features: {
    invitationsPerMonth: number;
    contactsLimit: number;
    storageGB: number;
    templates: 'basic' | 'premium' | 'all';
    watermark: boolean;
    analytics: boolean;
    prioritySupport: boolean;
    customBranding: boolean;
    apiAccess: boolean;
    teamMembers: number;
  };
  popular?: boolean;
}

export const packages: Package[] = [
  {
    id: 'free',
    name: {
      ar: 'مجاني',
      en: 'Free',
      fr: 'Gratuit',
      es: 'Gratis',
    },
    description: {
      ar: 'للمستخدمين الجدد والمناسبات البسيطة',
      en: 'For new users and simple events',
      fr: 'Pour les nouveaux utilisateurs et les événements simples',
      es: 'Para usuarios nuevos y eventos simples',
    },
    price: {
      monthly: 0,
      yearly: 0,
    },
    currency: 'USD',
    features: {
      invitationsPerMonth: 3,
      contactsLimit: 50,
      storageGB: 0.5,
      templates: 'basic',
      watermark: true,
      analytics: false,
      prioritySupport: false,
      customBranding: false,
      apiAccess: false,
      teamMembers: 1,
    },
  },
  {
    id: 'premium',
    name: {
      ar: 'مميز',
      en: 'Premium',
      fr: 'Premium',
      es: 'Premium',
    },
    description: {
      ar: 'للمستخدمين النشطين والمناسبات المتعددة',
      en: 'For active users and multiple events',
      fr: 'Pour les utilisateurs actifs et les événements multiples',
      es: 'Para usuarios activos y múltiples eventos',
    },
    price: {
      monthly: 9.99,
      yearly: 99.99,
    },
    currency: 'USD',
    features: {
      invitationsPerMonth: 20,
      contactsLimit: 500,
      storageGB: 5,
      templates: 'premium',
      watermark: false,
      analytics: true,
      prioritySupport: false,
      customBranding: false,
      apiAccess: false,
      teamMembers: 1,
    },
    popular: true,
  },
  {
    id: 'business',
    name: {
      ar: 'أعمال',
      en: 'Business',
      fr: 'Entreprise',
      es: 'Negocios',
    },
    description: {
      ar: 'للشركات والمؤسسات',
      en: 'For companies and organizations',
      fr: 'Pour les entreprises et les organisations',
      es: 'Para empresas y organizaciones',
    },
    price: {
      monthly: 29.99,
      yearly: 299.99,
    },
    currency: 'USD',
    features: {
      invitationsPerMonth: -1, // Unlimited
      contactsLimit: -1, // Unlimited
      storageGB: 50,
      templates: 'all',
      watermark: false,
      analytics: true,
      prioritySupport: true,
      customBranding: true,
      apiAccess: true,
      teamMembers: 5,
    },
  },
];

export const getPackageById = (id: string): Package | undefined => {
  return packages.find((pkg) => pkg.id === id);
};

export const getFeatureLabel = (
  feature: keyof Package['features'],
  locale: string
): string => {
  const labels: Record<keyof Package['features'], { ar: string; en: string }> = {
    invitationsPerMonth: {
      ar: 'دعوات شهرياً',
      en: 'Invitations/month',
    },
    contactsLimit: {
      ar: 'جهات اتصال',
      en: 'Contacts',
    },
    storageGB: {
      ar: 'مساحة تخزين',
      en: 'Storage',
    },
    templates: {
      ar: 'القوالب',
      en: 'Templates',
    },
    watermark: {
      ar: 'بدون علامة مائية',
      en: 'No watermark',
    },
    analytics: {
      ar: 'تحليلات متقدمة',
      en: 'Advanced analytics',
    },
    prioritySupport: {
      ar: 'دعم أولوية',
      en: 'Priority support',
    },
    customBranding: {
      ar: 'علامة تجارية مخصصة',
      en: 'Custom branding',
    },
    apiAccess: {
      ar: 'وصول API',
      en: 'API access',
    },
    teamMembers: {
      ar: 'أعضاء الفريق',
      en: 'Team members',
    },
  };

  return locale === 'ar' ? labels[feature].ar : labels[feature].en;
};

export const formatFeatureValue = (
  feature: keyof Package['features'],
  value: number | string | boolean,
  locale: string
): string => {
  if (typeof value === 'boolean') {
    return value ? '✓' : '✕';
  }

  if (value === -1) {
    return locale === 'ar' ? 'غير محدود' : 'Unlimited';
  }

  if (feature === 'storageGB') {
    return `${value} GB`;
  }

  if (feature === 'templates') {
    const labels = {
      basic: { ar: 'أساسي', en: 'Basic' },
      premium: { ar: 'مميز', en: 'Premium' },
      all: { ar: 'الكل', en: 'All' },
    };
    return locale === 'ar' ? labels[value as 'basic' | 'premium' | 'all'].ar : labels[value as 'basic' | 'premium' | 'all'].en;
  }

  return String(value);
};
