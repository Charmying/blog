/** The EEA, the UK, and Switzerland, where analytics cookies need consent first. Google Analytics runs without cookies there. */
const COOKIELESS_REGIONS = [
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE",
  "IS", "LI", "NO",
  "GB", "CH",
];

const CONSENT_DEFAULTS = { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "granted" };

/** Google consent mode defaults. They only work when they run before the Google Analytics script. */
export const googleConsentScript = `(function(){window.dataLayer=window.dataLayer||[];function gtag(){window.dataLayer.push(arguments)}gtag("consent","default",${JSON.stringify(CONSENT_DEFAULTS)});gtag("consent","default",${JSON.stringify({ ...CONSENT_DEFAULTS, analytics_storage: "denied", region: COOKIELESS_REGIONS })})})();`;
