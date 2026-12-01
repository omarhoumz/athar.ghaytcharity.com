import {
  IconBrandFacebookFilled,
  IconBrandLinkedinFilled,
  IconBrandTelegram,
  IconBrandWhatsapp,
  IconBrandX,
} from '@tabler/icons-react'
import { messages } from '../../i18n/messages'
import { SITE, pathFor } from '../../i18n/locales'

// Always share the canonical URL of the page's language, so links shared from a
// preview deploy still point at the real site.
export function shareFor(locale) {
  const { title, text } = messages[locale].share
  const shareUrl = `${SITE}${pathFor(locale)}`
  const url = encodeURIComponent(shareUrl)
  const enc = encodeURIComponent(text)
  return {
    url: shareUrl,
    title,
    text,
    targets: [
      {
        name: 'WhatsApp',
        href: `https://wa.me/?text=${encodeURIComponent(`${text} ${shareUrl}`)}`,
        icon: IconBrandWhatsapp,
      },
      {
        name: 'Facebook',
        href: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
        icon: IconBrandFacebookFilled,
      },
      {
        name: 'X',
        href: `https://x.com/intent/post?text=${enc}&url=${url}`,
        icon: IconBrandX,
      },
      {
        name: 'Telegram',
        href: `https://t.me/share/url?url=${url}&text=${enc}`,
        icon: IconBrandTelegram,
      },
      {
        name: 'LinkedIn',
        href: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
        icon: IconBrandLinkedinFilled,
      },
    ],
  }
}
