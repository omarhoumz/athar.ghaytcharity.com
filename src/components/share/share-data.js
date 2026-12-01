import {
  IconBrandFacebookFilled,
  IconBrandLinkedinFilled,
  IconBrandTelegram,
  IconBrandWhatsapp,
  IconBrandX,
} from '@tabler/icons-react'

// Always share the canonical URL, so links shared from a preview deploy still
// point at the real site.
export const shareUrl = 'https://athar.ghaytcharity.com/'
export const shareTitle = 'قطرة تغيّر الحياة | مبادرة أثر'
export const shareText =
  'ساهم معنا في حفر بئر جديد يوفّر مصدراً دائماً للماء لدوار توغزة بإقليم زاكورة.'

const url = encodeURIComponent(shareUrl)
const text = encodeURIComponent(shareText)

export const shareTargets = [
  {
    name: 'WhatsApp',
    href: `https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`,
    icon: IconBrandWhatsapp,
  },
  {
    name: 'Facebook',
    href: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
    icon: IconBrandFacebookFilled,
  },
  {
    name: 'X',
    href: `https://x.com/intent/post?text=${text}&url=${url}`,
    icon: IconBrandX,
  },
  {
    name: 'Telegram',
    href: `https://t.me/share/url?url=${url}&text=${text}`,
    icon: IconBrandTelegram,
  },
  {
    name: 'LinkedIn',
    href: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
    icon: IconBrandLinkedinFilled,
  },
]
