// Iconify API Service - Free icon library with 200,000+ icons
// API Documentation: https://iconify.design/docs/api/

const ICONIFY_API_BASE = 'https://api.iconify.design';

export interface IconifyIcon {
  prefix: string;
  name: string;
  svg: string;
}

export interface IconifySearchResult {
  icons: string[]; // Format: "prefix:name"
  total: number;
  limit: number;
  start: number;
}

export interface IconifyCollection {
  name: string;
  total: number;
  author?: {
    name: string;
    url?: string;
  };
  license?: {
    title: string;
    spdx?: string;
    url?: string;
  };
  samples?: string[];
  category?: string;
}

// Popular icon collections for quick access
export const popularCollections = [
  { prefix: 'mdi', name: 'Material Design Icons', category: 'General' },
  { prefix: 'ph', name: 'Phosphor Icons', category: 'General' },
  { prefix: 'lucide', name: 'Lucide', category: 'General' },
  { prefix: 'tabler', name: 'Tabler Icons', category: 'General' },
  { prefix: 'fluent', name: 'Fluent UI Icons', category: 'General' },
  { prefix: 'heroicons', name: 'Heroicons', category: 'General' },
  { prefix: 'bi', name: 'Bootstrap Icons', category: 'General' },
  { prefix: 'fa6-solid', name: 'Font Awesome Solid', category: 'General' },
  { prefix: 'noto', name: 'Noto Emoji', category: 'Emoji' },
  { prefix: 'twemoji', name: 'Twitter Emoji', category: 'Emoji' },
  { prefix: 'emojione', name: 'EmojiOne', category: 'Emoji' },
  { prefix: 'fxemoji', name: 'Firefox Emoji', category: 'Emoji' },
  { prefix: 'openmoji', name: 'OpenMoji', category: 'Emoji' },
  { prefix: 'game-icons', name: 'Game Icons', category: 'Themed' },
  { prefix: 'flat-color-icons', name: 'Flat Color Icons', category: 'Colored' },
];

// Icon categories for filtering - using single search term for better results
export const iconCategories = [
  { id: 'all', name: { en: 'All', ar: 'الكل' }, searchTerm: 'heart' },
  { id: 'wedding', name: { en: 'Wedding', ar: 'زفاف' }, searchTerm: 'wedding' },
  { id: 'birthday', name: { en: 'Birthday', ar: 'عيد ميلاد' }, searchTerm: 'birthday' },
  { id: 'baby', name: { en: 'Baby', ar: 'مولود' }, searchTerm: 'baby' },
  { id: 'graduation', name: { en: 'Graduation', ar: 'تخرج' }, searchTerm: 'graduation' },
  { id: 'religious', name: { en: 'Religious', ar: 'ديني' }, searchTerm: 'mosque' },
  { id: 'celebration', name: { en: 'Celebration', ar: 'احتفال' }, searchTerm: 'party' },
  { id: 'nature', name: { en: 'Nature', ar: 'طبيعة' }, searchTerm: 'flower' },
  { id: 'food', name: { en: 'Food', ar: 'طعام' }, searchTerm: 'food' },
  { id: 'music', name: { en: 'Music', ar: 'موسيقى' }, searchTerm: 'music' },
  { id: 'travel', name: { en: 'Travel', ar: 'سفر' }, searchTerm: 'travel' },
];

/**
 * Search for icons using Iconify API
 */
export async function searchIcons(query: string, limit: number = 64): Promise<IconifySearchResult> {
  try {
    const response = await fetch(
      `${ICONIFY_API_BASE}/search?query=${encodeURIComponent(query)}&limit=${limit}`
    );

    if (!response.ok) {
      throw new Error(`Search failed: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Iconify search error:', error);
    return { icons: [], total: 0, limit, start: 0 };
  }
}

/**
 * Get SVG for a specific icon
 */
export async function getIconSvg(iconName: string): Promise<string | null> {
  try {
    // iconName format: "prefix:name" (e.g., "mdi:heart")
    const [prefix, name] = iconName.split(':');

    const response = await fetch(`${ICONIFY_API_BASE}/${prefix}/${name}.svg`);

    if (!response.ok) {
      throw new Error(`Failed to fetch icon: ${response.statusText}`);
    }

    return await response.text();
  } catch (error) {
    console.error('Failed to get icon SVG:', error);
    return null;
  }
}

/**
 * Get multiple icons at once (more efficient)
 */
export async function getIconsSvg(iconNames: string[]): Promise<Map<string, string>> {
  const results = new Map<string, string>();

  // Group icons by prefix
  const byPrefix = new Map<string, string[]>();
  for (const iconName of iconNames) {
    const [prefix, name] = iconName.split(':');
    if (!byPrefix.has(prefix)) {
      byPrefix.set(prefix, []);
    }
    byPrefix.get(prefix)!.push(name);
  }

  // Fetch each prefix group
  await Promise.all(
    Array.from(byPrefix.entries()).map(async ([prefix, names]) => {
      try {
        const response = await fetch(
          `${ICONIFY_API_BASE}/${prefix}.json?icons=${names.join(',')}`
        );

        if (!response.ok) return;

        const data = await response.json();

        // Convert icon data to SVG
        for (const name of names) {
          const iconData = data.icons?.[name];
          if (iconData) {
            const width = iconData.width || data.width || 24;
            const height = iconData.height || data.height || 24;
            const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${iconData.body}</svg>`;
            results.set(`${prefix}:${name}`, svg);
          }
        }
      } catch (error) {
        console.error(`Failed to fetch icons for prefix ${prefix}:`, error);
      }
    })
  );

  return results;
}

/**
 * Search icons by category (uses predefined search term)
 */
export async function searchByCategory(categoryId: string, limit: number = 32): Promise<IconifySearchResult> {
  const category = iconCategories.find(c => c.id === categoryId);

  if (!category || categoryId === 'all') {
    // Return popular icons for 'all' category
    return searchIcons('heart', limit);
  }

  // Search using category search term
  const query = category.searchTerm || categoryId;
  return searchIcons(query, limit);
}

/**
 * Get list of all available icon collections
 */
export async function getCollections(): Promise<Record<string, IconifyCollection>> {
  try {
    const response = await fetch(`${ICONIFY_API_BASE}/collections`);

    if (!response.ok) {
      throw new Error(`Failed to fetch collections: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Failed to get collections:', error);
    return {};
  }
}

/**
 * Get icons from a specific collection
 */
export async function getCollectionIcons(prefix: string): Promise<string[]> {
  try {
    const response = await fetch(`${ICONIFY_API_BASE}/collection?prefix=${prefix}`);

    if (!response.ok) {
      throw new Error(`Failed to fetch collection: ${response.statusText}`);
    }

    const data = await response.json();

    // Return icon names with prefix
    if (data.uncategorized) {
      return data.uncategorized.map((name: string) => `${prefix}:${name}`);
    }

    // If categorized, flatten all categories
    const icons: string[] = [];
    if (data.categories) {
      for (const categoryIcons of Object.values(data.categories)) {
        icons.push(...(categoryIcons as string[]).map(name => `${prefix}:${name}`));
      }
    }

    return icons;
  } catch (error) {
    console.error('Failed to get collection icons:', error);
    return [];
  }
}
