/**
 * Get the base URL for the application.
 * Works in both client and server contexts.
 *
 * Priority:
 * 1. NEXT_PUBLIC_APP_URL (custom domain or manually set)
 * 2. VERCEL_URL (automatically set by Vercel)
 * 3. Window location origin (client-side fallback)
 * 4. Default fallback
 */
export function getBaseUrl(): string {
  // Check for explicitly set app URL first
  if (process.env.NEXT_PUBLIC_APP_URL) {
    return process.env.NEXT_PUBLIC_APP_URL;
  }

  // Vercel automatically sets VERCEL_URL for deployments
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }

  // Client-side: use window location
  if (typeof window !== 'undefined') {
    return window.location.origin;
  }

  // Fallback for development
  return 'http://localhost:3000';
}

/**
 * Generate the full invitation URL
 */
export function getInvitationUrl(shortCode: string, guestCode?: string): string {
  const baseUrl = getBaseUrl();
  let url = `${baseUrl}/i/${shortCode}`;
  if (guestCode) {
    url += `?g=${guestCode}`;
  }
  return url;
}
