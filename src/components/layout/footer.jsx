import { IconMail, IconPhone } from '@tabler/icons-react'
import { navigation } from './data/navigation'
import { SmartLink } from '../smart-link'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer id='contact' className='bg-gray-900'>
      <div className='mx-auto max-w-7xl px-6 pt-20 pb-8 sm:pt-24 lg:px-8 lg:pt-32'>
        <div className='grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-4'>
          <div>
            <h2 className='text-sm/6 font-semibold text-white'>جمعية غيث</h2>
            <p className='mt-2 max-w-md text-sm/6 text-pretty text-gray-300'>
              مبادرة إنسانية مغربية تسعى إلى تحسين واقع العيش في المناطق القروية
              من خلال مشاريع مستدامة.
            </p>
          </div>

          <div className='flex flex-col gap-4'>
            <h2 className='text-sm/6 font-semibold text-white'>تواصل معنا</h2>
            <div className='flex items-start gap-2 text-gray-300'>
              <IconMail className='h-6 w-4 opacity-70' />

              <div className='flex flex-col items-start gap-2'>
                <span className='opacity-90'>البريد الإلكتروني:</span>
                <a href='mailto:contact@ghayt.org' className='hover:text-white'>
                  contact@ghayt.org
                </a>
              </div>
            </div>
            <div className='flex items-start gap-2 text-gray-300'>
              <IconPhone className='h-6 w-4 opacity-70' />

              <div className='flex flex-col items-start gap-2'>
                <span className='opacity-90'>رقم الهاتف / واتساب:</span>
                <a
                  href='tel:+21251515324'
                  dir='ltr'
                  className='hover:text-white'
                >
                  +21251515324
                </a>
              </div>
            </div>
          </div>

          <div>
            <h2 className='text-sm/6 font-semibold text-white'>روابط سريعة</h2>

            <ul role='list' className='mt-6 space-y-4'>
              {navigation.quickLinks.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className='text-sm/6 text-gray-400 hover:text-white'
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className='text-sm/6 font-semibold text-white'>
              ️ ساهم بنشر الحملة عبر:
            </h2>
            <div className='mt-6 flex gap-x-6'>
              {navigation.social.map((item) => (
                <SmartLink
                  key={item.name}
                  href={item.href}
                  className='text-gray-400 hover:text-gray-300'
                >
                  <span className='sr-only'>{item.name}</span>
                  <item.icon aria-hidden='true' className='size-6' />
                </SmartLink>
              ))}
            </div>
          </div>
        </div>

        <div className='mt-16 grid min-h-(--footer-height) place-items-center border-t border-white/10 pt-8 sm:mt-20 lg:mt-24'>
          <p className='mt-8 text-center text-sm/6 text-gray-400 md:order-1 md:mt-0'>
            &copy; {year} جمعية غيث الخيرية. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  )
}
