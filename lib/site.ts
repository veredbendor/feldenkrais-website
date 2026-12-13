export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://sonomafeldenkrais.com"

export const SITE_NAME = "Sonoma Feldenkrais"

/** Cal.com booking link for the 60-minute private session (username/event-slug). */
export const CAL_LINK = "vered-ben-dor-lf7aqb/feldenkrais-session"

/** Full Cal.com booking URL. Fallback "open in a new tab" link under the embed. */
export const CAL_URL = `https://cal.com/${CAL_LINK}`

/** Internal page that hosts the Cal.com booking embed. Point every booking button here. */
export const BOOKING_PATH = "/book"

/** Public business number (Google Voice). Keeps the personal cell off listings. */
export const PHONE_DISPLAY = "(707) 583-9472"
export const PHONE_TEL = "+17075839472"

/** SMS deep link. Many desktops ignore sms:, so always show PHONE_DISPLAY as plain text too. */
export const PHONE_SMS = `sms:${PHONE_TEL}`

export const EMAIL = "bendor.vered@gmail.com"
