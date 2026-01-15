import { LocalizedText } from '@/types';

export interface CategoryData {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  icon: string;
  color: string;
  order: number;
}

export interface EventTypeData {
  id: string;
  categoryId: string;
  name: LocalizedText;
  description: LocalizedText;
  icon?: string;
}

export const categories: CategoryData[] = [
  {
    id: 'social',
    name: {
      ar: 'المناسبات الاجتماعية والعائلية',
      en: 'Social and Family Occasions',
      fr: 'Occasions sociales et familiales',
      es: 'Ocasiones sociales y familiares',
    },
    description: {
      ar: 'دعوات الزواج، الخطوبة، أعياد الميلاد وغيرها',
      en: 'Wedding, engagement, birthday invitations and more',
      fr: 'Invitations de mariage, fiançailles, anniversaires et plus',
      es: 'Invitaciones de boda, compromiso, cumpleaños y más',
    },
    icon: 'Heart',
    color: '#ec4899',
    order: 1,
  },
  {
    id: 'educational',
    name: {
      ar: 'المناسبات التعليمية',
      en: 'Educational Occasions',
      fr: 'Occasions éducatives',
      es: 'Ocasiones educativas',
    },
    description: {
      ar: 'حفلات التخرج، التكريم، والمناسبات الأكاديمية',
      en: 'Graduation, awards, and academic events',
      fr: 'Remises de diplômes, récompenses et événements académiques',
      es: 'Graduaciones, premios y eventos académicos',
    },
    icon: 'GraduationCap',
    color: '#3b82f6',
    order: 2,
  },
  {
    id: 'professional',
    name: {
      ar: 'المناسبات المهنية',
      en: 'Professional Occasions',
      fr: 'Occasions professionnelles',
      es: 'Ocasiones profesionales',
    },
    description: {
      ar: 'افتتاح الشركات، المؤتمرات، والفعاليات المهنية',
      en: 'Company openings, conferences, and professional events',
      fr: 'Ouvertures d\'entreprises, conférences et événements professionnels',
      es: 'Aperturas de empresas, conferencias y eventos profesionales',
    },
    icon: 'Briefcase',
    color: '#6366f1',
    order: 3,
  },
  {
    id: 'religious',
    name: {
      ar: 'المناسبات الدينية والثقافية',
      en: 'Religious and Cultural Occasions',
      fr: 'Occasions religieuses et culturelles',
      es: 'Ocasiones religiosas y culturales',
    },
    description: {
      ar: 'الأعياد الدينية والمهرجانات الثقافية',
      en: 'Religious holidays and cultural festivals',
      fr: 'Fêtes religieuses et festivals culturels',
      es: 'Fiestas religiosas y festivales culturales',
    },
    icon: 'Moon',
    color: '#10b981',
    order: 4,
  },
  {
    id: 'sad',
    name: {
      ar: 'المناسبات الحزينة والجنائزية',
      en: 'Sad and Funerary Occasions',
      fr: 'Occasions tristes et funéraires',
      es: 'Ocasiones tristes y funerarias',
    },
    description: {
      ar: 'بطاقات العزاء والتأبين',
      en: 'Condolence and memorial cards',
      fr: 'Cartes de condoléances et de commémoration',
      es: 'Tarjetas de condolencia y conmemoración',
    },
    icon: 'Heart',
    color: '#64748b',
    order: 5,
  },
  {
    id: 'public',
    name: {
      ar: 'المناسبات العامة والمجتمعية',
      en: 'Public and Community Occasions',
      fr: 'Occasions publiques et communautaires',
      es: 'Ocasiones públicas y comunitarias',
    },
    description: {
      ar: 'الأعياد الوطنية والفعاليات المجتمعية',
      en: 'National holidays and community events',
      fr: 'Fêtes nationales et événements communautaires',
      es: 'Fiestas nacionales y eventos comunitarios',
    },
    icon: 'Users',
    color: '#f59e0b',
    order: 6,
  },
  {
    id: 'sports',
    name: {
      ar: 'المناسبات الرياضية',
      en: 'Sports Occasions',
      fr: 'Occasions sportives',
      es: 'Ocasiones deportivas',
    },
    description: {
      ar: 'البطولات والفعاليات الرياضية',
      en: 'Tournaments and sporting events',
      fr: 'Tournois et événements sportifs',
      es: 'Torneos y eventos deportivos',
    },
    icon: 'Trophy',
    color: '#ef4444',
    order: 7,
  },
  {
    id: 'official',
    name: {
      ar: 'المناسبات الرسمية والدبلوماسية',
      en: 'Official and Diplomatic Occasions',
      fr: 'Occasions officielles et diplomatiques',
      es: 'Ocasiones oficiales y diplomáticas',
    },
    description: {
      ar: 'الاستقبالات الرسمية والمناسبات الدبلوماسية',
      en: 'Official receptions and diplomatic events',
      fr: 'Réceptions officielles et événements diplomatiques',
      es: 'Recepciones oficiales y eventos diplomáticos',
    },
    icon: 'Building',
    color: '#0ea5e9',
    order: 8,
  },
  {
    id: 'musical',
    name: {
      ar: 'المناسبات الموسيقية والفنية',
      en: 'Musical and Artistic Occasions',
      fr: 'Occasions musicales et artistiques',
      es: 'Ocasiones musicales y artísticas',
    },
    description: {
      ar: 'الحفلات الموسيقية والمعارض الفنية',
      en: 'Concerts and art exhibitions',
      fr: 'Concerts et expositions artistiques',
      es: 'Conciertos y exposiciones artísticas',
    },
    icon: 'Music',
    color: '#8b5cf6',
    order: 9,
  },
  {
    id: 'cultural',
    name: {
      ar: 'المناسبات الثقافية والوطنية',
      en: 'Cultural and National Occasions',
      fr: 'Occasions culturelles et nationales',
      es: 'Ocasiones culturales y nacionales',
    },
    description: {
      ar: 'المهرجانات الثقافية والأعياد الوطنية',
      en: 'Cultural festivals and national holidays',
      fr: 'Festivals culturels et fêtes nationales',
      es: 'Festivales culturales y fiestas nacionales',
    },
    icon: 'Flag',
    color: '#14b8a6',
    order: 10,
  },
  {
    id: 'medical',
    name: {
      ar: 'المناسبات الطبية والصحية',
      en: 'Medical and Health Occasions',
      fr: 'Occasions médicales et sanitaires',
      es: 'Ocasiones médicas y sanitarias',
    },
    description: {
      ar: 'المؤتمرات الطبية وحملات التوعية الصحية',
      en: 'Medical conferences and health awareness campaigns',
      fr: 'Conférences médicales et campagnes de sensibilisation',
      es: 'Conferencias médicas y campañas de salud',
    },
    icon: 'Heart',
    color: '#06b6d4',
    order: 11,
  },
  {
    id: 'sectoral',
    name: {
      ar: 'المناسبات القطاعية والمهنية',
      en: 'Sectoral and Professional Occasions',
      fr: 'Occasions sectorielles et professionnelles',
      es: 'Ocasiones sectoriales y profesionales',
    },
    description: {
      ar: 'المؤتمرات القطاعية وورش العمل',
      en: 'Sector conferences and workshops',
      fr: 'Conférences sectorielles et ateliers',
      es: 'Conferencias sectoriales y talleres',
    },
    icon: 'Building2',
    color: '#84cc16',
    order: 12,
  },
  {
    id: 'rhetorical',
    name: {
      ar: 'المناسبات الخطابية والإعلامية',
      en: 'Rhetorical and Media Occasions',
      fr: 'Occasions rhétoriques et médiatiques',
      es: 'Ocasiones retóricas y mediáticas',
    },
    description: {
      ar: 'المؤتمرات الصحفية وإطلاق الكتب',
      en: 'Press conferences and book launches',
      fr: 'Conférences de presse et lancements de livres',
      es: 'Conferencias de prensa y lanzamientos de libros',
    },
    icon: 'Mic',
    color: '#f97316',
    order: 13,
  },
  {
    id: 'community',
    name: {
      ar: 'المناسبات المجتمعية والسياسية',
      en: 'Community and Political Occasions',
      fr: 'Occasions communautaires et politiques',
      es: 'Ocasiones comunitarias y políticas',
    },
    description: {
      ar: 'الفعاليات المجتمعية والحملات التوعوية',
      en: 'Community events and awareness campaigns',
      fr: 'Événements communautaires et campagnes de sensibilisation',
      es: 'Eventos comunitarios y campañas de concienciación',
    },
    icon: 'Users',
    color: '#a855f7',
    order: 14,
  },
  {
    id: 'humanitarian',
    name: {
      ar: 'المناسبات الإنسانية والخيرية',
      en: 'Humanitarian and Charitable Occasions',
      fr: 'Occasions humanitaires et caritatives',
      es: 'Ocasiones humanitarias y benéficas',
    },
    description: {
      ar: 'حملات التبرع والفعاليات الخيرية',
      en: 'Donation campaigns and charitable events',
      fr: 'Campagnes de dons et événements caritatifs',
      es: 'Campañas de donación y eventos benéficos',
    },
    icon: 'HandHeart',
    color: '#22c55e',
    order: 15,
  },
  {
    id: 'environmental',
    name: {
      ar: 'المناسبات البيئية والعلمية',
      en: 'Environmental and Scientific Occasions',
      fr: 'Occasions environnementales et scientifiques',
      es: 'Ocasiones medioambientales y científicas',
    },
    description: {
      ar: 'المؤتمرات البيئية والفعاليات العلمية',
      en: 'Environmental conferences and scientific events',
      fr: 'Conférences environnementales et événements scientifiques',
      es: 'Conferencias ambientales y eventos científicos',
    },
    icon: 'Leaf',
    color: '#16a34a',
    order: 16,
  },
  {
    id: 'exhibitions',
    name: {
      ar: 'المعارض والاحتفاليات',
      en: 'Exhibitions and Celebrations',
      fr: 'Expositions et célébrations',
      es: 'Exposiciones y celebraciones',
    },
    description: {
      ar: 'المعارض التجارية والاحتفاليات العامة',
      en: 'Trade exhibitions and public celebrations',
      fr: 'Expositions commerciales et célébrations publiques',
      es: 'Exposiciones comerciales y celebraciones públicas',
    },
    icon: 'Store',
    color: '#e11d48',
    order: 17,
  },
  {
    id: 'other',
    name: {
      ar: 'أخرى',
      en: 'Other',
      fr: 'Autres',
      es: 'Otras',
    },
    description: {
      ar: 'مناسبات أخرى متنوعة',
      en: 'Other miscellaneous occasions',
      fr: 'Autres occasions diverses',
      es: 'Otras ocasiones diversas',
    },
    icon: 'MoreHorizontal',
    color: '#94a3b8',
    order: 18,
  },
];

export const eventTypes: EventTypeData[] = [
  // Social and Family
  {
    id: 'engagement',
    categoryId: 'social',
    name: { ar: 'خطوبة', en: 'Engagement', fr: 'Fiançailles', es: 'Compromiso' },
    description: { ar: 'دعوة حفل خطوبة', en: 'Engagement party invitation', fr: 'Invitation aux fiançailles', es: 'Invitación de compromiso' },
  },
  {
    id: 'wedding',
    categoryId: 'social',
    name: { ar: 'زواج', en: 'Wedding', fr: 'Mariage', es: 'Boda' },
    description: { ar: 'دعوة حفل زفاف', en: 'Wedding invitation', fr: 'Invitation de mariage', es: 'Invitación de boda' },
  },
  {
    id: 'anniversary',
    categoryId: 'social',
    name: { ar: 'ذكرى زواج', en: 'Wedding Anniversary', fr: 'Anniversaire de mariage', es: 'Aniversario de boda' },
    description: { ar: 'دعوة ذكرى زواج', en: 'Wedding anniversary invitation', fr: 'Invitation anniversaire de mariage', es: 'Invitación de aniversario' },
  },
  {
    id: 'baby-shower',
    categoryId: 'social',
    name: { ar: 'استقبال مولود', en: 'Baby Shower', fr: 'Baby shower', es: 'Baby shower' },
    description: { ar: 'دعوة استقبال مولود', en: 'Baby shower invitation', fr: 'Invitation baby shower', es: 'Invitación baby shower' },
  },
  {
    id: 'birthday',
    categoryId: 'social',
    name: { ar: 'عيد ميلاد', en: 'Birthday', fr: 'Anniversaire', es: 'Cumpleaños' },
    description: { ar: 'دعوة عيد ميلاد', en: 'Birthday invitation', fr: 'Invitation d\'anniversaire', es: 'Invitación de cumpleaños' },
  },
  {
    id: 'family-gathering',
    categoryId: 'social',
    name: { ar: 'تجمع عائلي', en: 'Family Gathering', fr: 'Réunion familiale', es: 'Reunión familiar' },
    description: { ar: 'دعوة تجمع عائلي', en: 'Family gathering invitation', fr: 'Invitation réunion familiale', es: 'Invitación reunión familiar' },
  },
  {
    id: 'dinner',
    categoryId: 'social',
    name: { ar: 'دعوة عشاء', en: 'Dinner Invitation', fr: 'Invitation à dîner', es: 'Invitación a cenar' },
    description: { ar: 'دعوة عشاء', en: 'Dinner invitation', fr: 'Invitation à dîner', es: 'Invitación a cenar' },
  },
  {
    id: 'surprise-party',
    categoryId: 'social',
    name: { ar: 'حفلة مفاجئة', en: 'Surprise Party', fr: 'Fête surprise', es: 'Fiesta sorpresa' },
    description: { ar: 'دعوة حفلة مفاجئة', en: 'Surprise party invitation', fr: 'Invitation fête surprise', es: 'Invitación fiesta sorpresa' },
  },
  {
    id: 'housewarming',
    categoryId: 'social',
    name: { ar: 'منزل جديد', en: 'Housewarming', fr: 'Pendaison de crémaillère', es: 'Inauguración de casa' },
    description: { ar: 'دعوة منزل جديد', en: 'Housewarming invitation', fr: 'Invitation crémaillère', es: 'Invitación inauguración' },
  },
  {
    id: 'welcome-party',
    categoryId: 'social',
    name: { ar: 'حفلة استقبال', en: 'Welcome Party', fr: 'Fête de bienvenue', es: 'Fiesta de bienvenida' },
    description: { ar: 'دعوة حفلة استقبال', en: 'Welcome party invitation', fr: 'Invitation fête de bienvenue', es: 'Invitación fiesta de bienvenida' },
  },
  {
    id: 'retirement',
    categoryId: 'social',
    name: { ar: 'تقاعد', en: 'Retirement', fr: 'Retraite', es: 'Jubilación' },
    description: { ar: 'دعوة حفل تقاعد', en: 'Retirement party invitation', fr: 'Invitation fête de retraite', es: 'Invitación fiesta de jubilación' },
  },

  // Educational
  {
    id: 'graduation',
    categoryId: 'educational',
    name: { ar: 'تخرج', en: 'Graduation', fr: 'Remise de diplômes', es: 'Graduación' },
    description: { ar: 'دعوة حفل تخرج', en: 'Graduation invitation', fr: 'Invitation remise de diplômes', es: 'Invitación de graduación' },
  },
  {
    id: 'student-award',
    categoryId: 'educational',
    name: { ar: 'تكريم طلاب', en: 'Student Award', fr: 'Récompense étudiants', es: 'Premio estudiantil' },
    description: { ar: 'دعوة حفل تكريم', en: 'Award ceremony invitation', fr: 'Invitation cérémonie de récompense', es: 'Invitación ceremonia de premios' },
  },
  {
    id: 'school-year-start',
    categoryId: 'educational',
    name: { ar: 'بداية العام الدراسي', en: 'Start of School Year', fr: 'Rentrée scolaire', es: 'Inicio del año escolar' },
    description: { ar: 'دعوة بداية العام الدراسي', en: 'Start of school year invitation', fr: 'Invitation rentrée scolaire', es: 'Invitación inicio escolar' },
  },
  {
    id: 'parent-meeting',
    categoryId: 'educational',
    name: { ar: 'اجتماع أولياء الأمور', en: 'Parent-Teacher Meeting', fr: 'Réunion parents-professeurs', es: 'Reunión de padres' },
    description: { ar: 'دعوة اجتماع أولياء الأمور', en: 'Parent meeting invitation', fr: 'Invitation réunion parents', es: 'Invitación reunión de padres' },
  },

  // Professional
  {
    id: 'promotion',
    categoryId: 'professional',
    name: { ar: 'ترقية وظيفية', en: 'Job Promotion', fr: 'Promotion professionnelle', es: 'Ascenso laboral' },
    description: { ar: 'دعوة حفل ترقية', en: 'Promotion celebration invitation', fr: 'Invitation célébration promotion', es: 'Invitación celebración de ascenso' },
  },
  {
    id: 'company-opening',
    categoryId: 'professional',
    name: { ar: 'افتتاح شركة', en: 'Company Opening', fr: 'Ouverture d\'entreprise', es: 'Apertura de empresa' },
    description: { ar: 'دعوة افتتاح شركة', en: 'Company opening invitation', fr: 'Invitation ouverture entreprise', es: 'Invitación apertura de empresa' },
  },
  {
    id: 'conference',
    categoryId: 'professional',
    name: { ar: 'مؤتمر', en: 'Conference', fr: 'Conférence', es: 'Conferencia' },
    description: { ar: 'دعوة حضور مؤتمر', en: 'Conference invitation', fr: 'Invitation conférence', es: 'Invitación a conferencia' },
  },
  {
    id: 'seminar',
    categoryId: 'professional',
    name: { ar: 'ندوة', en: 'Seminar', fr: 'Séminaire', es: 'Seminario' },
    description: { ar: 'دعوة حضور ندوة', en: 'Seminar invitation', fr: 'Invitation séminaire', es: 'Invitación a seminario' },
  },
  {
    id: 'workshop',
    categoryId: 'professional',
    name: { ar: 'ورشة عمل', en: 'Workshop', fr: 'Atelier', es: 'Taller' },
    description: { ar: 'دعوة ورشة عمل', en: 'Workshop invitation', fr: 'Invitation atelier', es: 'Invitación a taller' },
  },

  // Religious
  {
    id: 'eid-fitr',
    categoryId: 'religious',
    name: { ar: 'عيد الفطر', en: 'Eid al-Fitr', fr: 'Aïd al-Fitr', es: 'Eid al-Fitr' },
    description: { ar: 'تهنئة عيد الفطر', en: 'Eid al-Fitr greeting', fr: 'Vœux de l\'Aïd al-Fitr', es: 'Felicitación Eid al-Fitr' },
  },
  {
    id: 'eid-adha',
    categoryId: 'religious',
    name: { ar: 'عيد الأضحى', en: 'Eid al-Adha', fr: 'Aïd al-Adha', es: 'Eid al-Adha' },
    description: { ar: 'تهنئة عيد الأضحى', en: 'Eid al-Adha greeting', fr: 'Vœux de l\'Aïd al-Adha', es: 'Felicitación Eid al-Adha' },
  },
  {
    id: 'ramadan',
    categoryId: 'religious',
    name: { ar: 'رمضان', en: 'Ramadan', fr: 'Ramadan', es: 'Ramadán' },
    description: { ar: 'دعوة إفطار رمضاني', en: 'Ramadan iftar invitation', fr: 'Invitation iftar du Ramadan', es: 'Invitación iftar de Ramadán' },
  },
  {
    id: 'christmas',
    categoryId: 'religious',
    name: { ar: 'عيد الميلاد', en: 'Christmas', fr: 'Noël', es: 'Navidad' },
    description: { ar: 'تهنئة عيد الميلاد', en: 'Christmas greeting', fr: 'Vœux de Noël', es: 'Felicitación de Navidad' },
  },
  {
    id: 'new-year',
    categoryId: 'religious',
    name: { ar: 'رأس السنة', en: 'New Year', fr: 'Nouvel An', es: 'Año Nuevo' },
    description: { ar: 'تهنئة رأس السنة', en: 'New Year greeting', fr: 'Vœux de Nouvel An', es: 'Felicitación de Año Nuevo' },
  },
  {
    id: 'diwali',
    categoryId: 'religious',
    name: { ar: 'ديوالي', en: 'Diwali', fr: 'Diwali', es: 'Diwali' },
    description: { ar: 'تهنئة ديوالي', en: 'Diwali greeting', fr: 'Vœux de Diwali', es: 'Felicitación de Diwali' },
  },

  // Sad and Funerary
  {
    id: 'condolence',
    categoryId: 'sad',
    name: { ar: 'عزاء', en: 'Condolence', fr: 'Condoléances', es: 'Condolencias' },
    description: { ar: 'بطاقة عزاء', en: 'Condolence card', fr: 'Carte de condoléances', es: 'Tarjeta de condolencias' },
  },
  {
    id: 'memorial',
    categoryId: 'sad',
    name: { ar: 'تأبين', en: 'Memorial', fr: 'Commémoration', es: 'Conmemoración' },
    description: { ar: 'دعوة حفل تأبين', en: 'Memorial service invitation', fr: 'Invitation commémoration', es: 'Invitación conmemoración' },
  },
  {
    id: 'obituary',
    categoryId: 'sad',
    name: { ar: 'نعي', en: 'Obituary', fr: 'Avis de décès', es: 'Obituario' },
    description: { ar: 'إعلان نعي', en: 'Obituary announcement', fr: 'Annonce de décès', es: 'Anuncio de fallecimiento' },
  },

  // Sports
  {
    id: 'tournament-opening',
    categoryId: 'sports',
    name: { ar: 'افتتاح بطولة', en: 'Tournament Opening', fr: 'Ouverture de tournoi', es: 'Apertura de torneo' },
    description: { ar: 'دعوة افتتاح بطولة', en: 'Tournament opening invitation', fr: 'Invitation ouverture tournoi', es: 'Invitación apertura de torneo' },
  },
  {
    id: 'finals',
    categoryId: 'sports',
    name: { ar: 'نهائي', en: 'Finals', fr: 'Finales', es: 'Finales' },
    description: { ar: 'دعوة مباراة نهائية', en: 'Finals invitation', fr: 'Invitation finales', es: 'Invitación finales' },
  },
  {
    id: 'victory-celebration',
    categoryId: 'sports',
    name: { ar: 'احتفال بالفوز', en: 'Victory Celebration', fr: 'Célébration de victoire', es: 'Celebración de victoria' },
    description: { ar: 'دعوة احتفال بالفوز', en: 'Victory celebration invitation', fr: 'Invitation célébration victoire', es: 'Invitación celebración victoria' },
  },

  // Exhibitions
  {
    id: 'trade-exhibition',
    categoryId: 'exhibitions',
    name: { ar: 'معرض تجاري', en: 'Trade Exhibition', fr: 'Exposition commerciale', es: 'Exposición comercial' },
    description: { ar: 'دعوة معرض تجاري', en: 'Trade exhibition invitation', fr: 'Invitation exposition commerciale', es: 'Invitación exposición comercial' },
  },
  {
    id: 'art-exhibition',
    categoryId: 'exhibitions',
    name: { ar: 'معرض فني', en: 'Art Exhibition', fr: 'Exposition artistique', es: 'Exposición artística' },
    description: { ar: 'دعوة معرض فني', en: 'Art exhibition invitation', fr: 'Invitation exposition artistique', es: 'Invitación exposición artística' },
  },
  {
    id: 'grand-opening',
    categoryId: 'exhibitions',
    name: { ar: 'افتتاح كبير', en: 'Grand Opening', fr: 'Grande ouverture', es: 'Gran apertura' },
    description: { ar: 'دعوة افتتاح كبير', en: 'Grand opening invitation', fr: 'Invitation grande ouverture', es: 'Invitación gran apertura' },
  },

  // Other common events
  {
    id: 'apology-card',
    categoryId: 'other',
    name: { ar: 'بطاقة اعتذار', en: 'Apology Card', fr: 'Carte d\'excuses', es: 'Tarjeta de disculpa' },
    description: { ar: 'بطاقة اعتذار عن مناسبة', en: 'Event apology card', fr: 'Carte d\'excuses pour événement', es: 'Tarjeta de disculpa por evento' },
  },
  {
    id: 'date-change',
    categoryId: 'other',
    name: { ar: 'تغيير موعد', en: 'Date Change', fr: 'Changement de date', es: 'Cambio de fecha' },
    description: { ar: 'إشعار تغيير موعد', en: 'Date change notification', fr: 'Notification changement de date', es: 'Notificación cambio de fecha' },
  },
  {
    id: 'venue-change',
    categoryId: 'other',
    name: { ar: 'تغيير مكان', en: 'Venue Change', fr: 'Changement de lieu', es: 'Cambio de lugar' },
    description: { ar: 'إشعار تغيير مكان', en: 'Venue change notification', fr: 'Notification changement de lieu', es: 'Notificación cambio de lugar' },
  },
];

export function getCategoryById(id: string): CategoryData | undefined {
  return categories.find((cat) => cat.id === id);
}

export function getEventTypeById(id: string): EventTypeData | undefined {
  return eventTypes.find((event) => event.id === id);
}

export function getEventTypesByCategory(categoryId: string): EventTypeData[] {
  return eventTypes.filter((event) => event.categoryId === categoryId);
}
