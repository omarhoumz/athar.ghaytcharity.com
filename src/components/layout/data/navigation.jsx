import {
  IconBrandFacebookFilled,
  IconBrandInstagram,
  IconBrandLinkedinFilled,
} from '@tabler/icons-react'

export const navigation = {
  quickLinks: [
    { name: 'من نحن', href: '#about' },
    { name: 'شارك الحملة', href: '#campaign' },
    { name: 'اتصل بنا', href: '#contact' },
  ],

  follow: [
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/initiative.athar',
      icon: IconBrandFacebookFilled,
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/initiative.athar/',
      icon: IconBrandInstagram,
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/company/initiative-athar',
      icon: IconBrandLinkedinFilled,
    },
  ],
}
