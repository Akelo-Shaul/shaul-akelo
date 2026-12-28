/**
 * Canonical origin for the deployed site, with no trailing slash.
 *
 * Every absolute URL Google sees — canonicals, OG tags, sitemap entries, JSON-LD — is built from
 * this one value, so there is a single place to change it if the domain ever moves. It is a plain
 * constant rather than an env var on purpose: the canonical host must be identical in every
 * environment, otherwise preview deploys would emit canonicals pointing at themselves and compete
 * with production in the index.
 */
export const SITE_URL = 'https://shaulakelo.com'

export const SITE_NAME = 'Shaul Akelo'

/** Used as the OG/Twitter description wherever a page doesn't set something more specific. */
export const SITE_DESCRIPTION =
  'Shaul Akelo is a software developer and data scientist in Nairobi, Kenya, building web applications, data pipelines, and interactive dashboards for businesses worldwide.'

/**
 * Google Tag Manager container. Loaded once for every route from the root layout via
 * @next/third-parties; tags (GA4, conversions) are configured in the GTM dashboard, not here.
 */
export const GTM_ID = 'GTM-MF49XPBP'

/**
 * WhatsApp click-to-chat, on the same number as the phone links. Opens WhatsApp (app or web)
 * with a starter message already typed, so the visitor only has to press send.
 */
export const WHATSAPP_NUMBER = '254115089122'
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi Shaul, I found you through your website and I'd like to talk about a project."
)}`
