import { IconMail, IconPhone } from '@tabler/icons-react'
import { contact } from '../../data/contact'
import { useLocale } from '../../i18n/locale-context'
import { ShareLinks } from '../share/share-links'
import { SmartLink } from '../smart-link'
import { LangSwitch } from './lang-switch'

const year = new Date().getFullYear()

export function Footer() {
  const { t, href } = useLocale()
  const f = t.footer
  const quickLinks = [
    { name: f.quick.about, href: href('about') },
    { name: f.quick.share, href: href('home', '#share') },
    { name: f.quick.contact, href: href('home', '#contact') },
  ]

  return (
    <footer id='contact' className='bg-gray-900'>
      <div className='mx-auto max-w-7xl px-6 pt-20 pb-8 sm:pt-24 lg:px-8 lg:pt-32'>
        <div className='grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-4'>
          <div>
            <h2 className='text-sm/6 font-semibold text-white'>{f.orgTitle}</h2>
            <p className='mt-2 max-w-md text-sm/6 text-pretty text-gray-300'>
              {f.orgText}
            </p>
            <SmartLink
              href='https://ghaytcharity.com/'
              className='mt-3 inline-block py-1 text-sm/6 font-semibold text-white hover:text-blue-200'
            >
              ghaytcharity.com
            </SmartLink>
          </div>

          <div className='flex flex-col gap-4'>
            <h2 className='text-sm/6 font-semibold text-white'>
              {f.contactTitle}
            </h2>
            <div className='flex items-start gap-2 text-gray-300'>
              <IconMail aria-hidden='true' className='h-6 w-4 opacity-70' />
              <div className='flex flex-col items-start gap-2'>
                <span className='opacity-90'>{f.email}</span>
                <a
                  href={`mailto:${contact.email}`}
                  className='hover:text-white'
                >
                  {contact.email}
                </a>
              </div>
            </div>
            <div className='flex items-start gap-2 text-gray-300'>
              <IconPhone aria-hidden='true' className='h-6 w-4 opacity-70' />
              <div className='flex flex-col items-start gap-2'>
                <span className='opacity-90'>{f.phone}</span>
                <a
                  href={`tel:${contact.phone}`}
                  dir='ltr'
                  className='hover:text-white'
                >
                  {contact.phone}
                </a>
              </div>
            </div>
          </div>

          <div>
            <h2 className='text-sm/6 font-semibold text-white'>
              {f.quickTitle}
            </h2>
            <ul role='list' className='mt-6 space-y-4'>
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className='inline-block py-1 text-sm/6 text-gray-400 hover:text-white'
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div id='share' className='scroll-mt-8'>
            <h2 className='text-sm/6 font-semibold text-white'>
              {f.shareTitle}
            </h2>
            <ShareLinks
              className='mt-6'
              itemClassName='text-gray-400 hover:text-white'
            />
          </div>
        </div>

        <div className='mt-16 flex min-h-(--footer-height) flex-col items-center justify-center gap-4 border-t border-white/10 pt-8 sm:mt-20 lg:mt-24'>
          <LangSwitch className='[&_a]:text-gray-300 [&_a:hover]:bg-white/5 [&_a[aria-current]]:bg-white/10 [&_a[aria-current]]:text-white' />
          <p className='text-center text-sm/6 text-gray-400'>
            {f.rights(year)}
          </p>
        </div>
      </div>
    </footer>
  )
}
