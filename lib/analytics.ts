/**
 * Analytics Library - GA4 via GTM + Mixpanel
 *
 * Track events across the Alfred marketing site.
 * Events are only fired when the respective env vars are set.
 *
 * Required env vars:
 * - NEXT_PUBLIC_GTM_ID (for GA4 via Google Tag Manager)
 * - NEXT_PUBLIC_MIXPANEL_TOKEN (optional, for product analytics)
 */

// Type definitions for better DX
type EventName =
  | 'segment_selected'
  | 'cta_activate_convenio_click'
  | 'cta_download_app_click'
  | 'form_start_empresas'
  | 'form_start_talleres'
  | 'form_start_alianzas'
  | 'form_submit_empresas'
  | 'form_submit_talleres'
  | 'form_submit_alianzas'
  | 'calendly_view'
  | 'service_page_view'
  | 'blog_post_view';

interface EventProperties {
  [key: string]: string | number | boolean | undefined;
}

// Check if we're in browser
const isBrowser = typeof window !== 'undefined';

// Get GTM ID from env
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;
const MIXPANEL_TOKEN = process.env.NEXT_PUBLIC_MIXPANEL_TOKEN;

/**
 * Initialize GTM (call once in layout)
 */
export function initGTM(): void {
  if (!isBrowser || !GTM_ID) return;

  // GTM is initialized via next/third-parties in layout
  console.log('[Analytics] GTM initialized with ID:', GTM_ID);
}

/**
 * Initialize Mixpanel (call once in layout)
 */
export function initMixpanel(): void {
  if (!isBrowser || !MIXPANEL_TOKEN) return;

  // Dynamic import for Mixpanel to reduce bundle size
  import('mixpanel-browser').then((mixpanel) => {
    mixpanel.default.init(MIXPANEL_TOKEN, {
      debug: process.env.NODE_ENV === 'development',
      track_pageview: true,
      persistence: 'localStorage',
    });
    console.log('[Analytics] Mixpanel initialized');
  }).catch(() => {
    console.warn('[Analytics] Mixpanel failed to load');
  });
}

/**
 * Track an event to both GA4 (via GTM) and Mixpanel
 */
export function trackEvent(eventName: EventName, properties?: EventProperties): void {
  if (!isBrowser) return;

  const eventData = {
    event: eventName,
    ...properties,
    timestamp: new Date().toISOString(),
  };

  // Track to GA4 via GTM dataLayer
  if (GTM_ID && window.dataLayer) {
    window.dataLayer.push(eventData);
    console.log('[Analytics] GTM event:', eventName, properties);
  }

  // Track to Mixpanel
  if (MIXPANEL_TOKEN) {
    import('mixpanel-browser').then((mixpanel) => {
      mixpanel.default.track(eventName, properties);
    }).catch(() => {});
  }
}

/**
 * Track segment selection (Persona/Empresa/Taller)
 */
export function trackSegmentSelected(segment: 'persona' | 'empresa' | 'taller'): void {
  trackEvent('segment_selected', { segment });
}

/**
 * Track "Activar convenio" CTA click
 */
export function trackActivateConvenioClick(location: string): void {
  trackEvent('cta_activate_convenio_click', { location });
}

/**
 * Track app download CTA click
 */
export function trackDownloadAppClick(location: string): void {
  trackEvent('cta_download_app_click', { location });
}

/**
 * Track form start (when user begins filling)
 */
export function trackFormStart(segment: 'empresas' | 'talleres' | 'alianzas'): void {
  trackEvent(`form_start_${segment}` as EventName);
}

/**
 * Track form submission
 */
export function trackFormSubmit(
  segment: 'empresas' | 'talleres' | 'alianzas',
  properties?: EventProperties
): void {
  trackEvent(`form_submit_${segment}` as EventName, properties);
}

/**
 * Track Calendly embed view
 */
export function trackCalendlyView(): void {
  trackEvent('calendly_view');
}

/**
 * Track service page view
 */
export function trackServicePageView(slug: string): void {
  trackEvent('service_page_view', { slug });
}

/**
 * Track blog post view
 */
export function trackBlogPostView(slug: string, category?: string): void {
  trackEvent('blog_post_view', { slug, category });
}

/**
 * Get UTM parameters from URL
 */
export function getUTMParams(): Record<string, string> {
  if (!isBrowser) return {};

  const params = new URLSearchParams(window.location.search);
  const utmParams: Record<string, string> = {};

  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'].forEach((key) => {
    const value = params.get(key);
    if (value) utmParams[key] = value;
  });

  return utmParams;
}

// Extend Window interface for dataLayer
declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
  }
}
