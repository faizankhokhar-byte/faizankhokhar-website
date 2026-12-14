import Script from "next/script";

const GA4_ID = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID?.trim() || "";
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID?.trim() || "";

/**
 * Google Consent Mode v2 defaults, set before any Google tag loads.
 * - Advertising storage is denied everywhere (the site runs no ads).
 * - Analytics cookies are denied for visitors in the EEA, UK and Switzerland,
 *   because the site has no consent banner; Google receives cookieless pings
 *   only. Everyone else gets normal analytics.
 * If a consent banner is added later, it should call
 * gtag('consent', 'update', { analytics_storage: 'granted' }) after opt-in.
 */
const CONSENT_REGIONS = [
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR",
  "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK",
  "SI", "ES", "SE", "IS", "LI", "NO", "GB", "CH",
];

const consentDefaults = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied', region: ${JSON.stringify(CONSENT_REGIONS)} });
gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });`;

/**
 * Renders GA4 and/or GTM scripts strictly when real measurement IDs are configured
 * via environment variables. Renders nothing by default to avoid fake IDs or dead requests.
 */
export function AnalyticsScripts() {
  if (!GA4_ID && !GTM_ID) {
    return null;
  }

  return (
    <>
      {GTM_ID ? (
        <Script id="gtm-init" strategy="afterInteractive">
          {`${consentDefaults}
          (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
      ) : null}

      {GA4_ID && !GTM_ID ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`${consentDefaults}
            gtag('js', new Date());
            gtag('config', '${GA4_ID}', { anonymize_ip: true });`}
          </Script>
        </>
      ) : null}
    </>
  );
}
