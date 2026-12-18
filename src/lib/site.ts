/**
 * Business details shown across the site.
 *
 * TODO(owner): replace every value marked PLACEHOLDER before launch.
 */
export const site = {
  name: "STL SuperBox",
  tagline: "Sold & installed in St. Louis",
  description:
    "Local St. Louis reseller of SuperBox streaming boxes. Order online for shipping, local pickup, or in-home installation.",
  /** PLACEHOLDER: display format, e.g. "(314) 555-0123". */
  phoneDisplay: "(314) [PHONE]",
  /** PLACEHOLDER: digits only for tel: and sms: links, e.g. "+13145550123". */
  phoneHref: "+1314",
  /** PLACEHOLDER */
  email: "[EMAIL]",
  /** PLACEHOLDER */
  hours: "Mon–Sat, [HOURS]",
  serviceArea: "St. Louis metro",
  /** PLACEHOLDER: where local pickup orders are collected. */
  pickupLocation: "[PICKUP LOCATION]",
  /** PLACEHOLDER: business days for shipped orders to arrive. */
  shippingDays: "[X]",
} as const
