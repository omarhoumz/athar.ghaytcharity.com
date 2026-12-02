import {
  IconArrowRight,
  IconBrandFacebookFilled,
  IconBrandInstagram,
  IconBrandLinkedinFilled,
} from '@tabler/icons-react'
import { SmartLink } from '../../../components/smart-link'
import { follow } from '../../../data/contact'
import { useLocale } from '../../../i18n/locale-context'

const followIcons = {
  Facebook: IconBrandFacebookFilled,
  Instagram: IconBrandInstagram,
  LinkedIn: IconBrandLinkedinFilled,
}

export function AboutUs() {
  const { t, href } = useLocale()
  const a = t.aboutSection
  return (
    <section
      id='about'
      className='bg-gradient-to-b to-[#EFF6FF] px-6 py-20 md:px-10 md:py-28'
    >
      <div className='mx-auto grid max-w-6xl grid-cols-1 gap-4 md:grid-cols-2 md:gap-8'>
        <div className='aspect-square'>
          <img
            src='/team.webp'
            srcSet='/team-528.webp 528w, /team-720.webp 720w, /team.webp 1056w'
            sizes='(min-width: 1152px) 528px, (min-width: 768px) 45vw, calc(100vw - 48px)'
            alt=''
            width={1056}
            height={792}
            loading='lazy'
            decoding='async'
            className='size-full rounded-2xl object-cover shadow-xl'
          />
        </div>
        <div>
          <div className='w-fit rounded-full bg-blue-100 px-4 py-1.5 text-blue-900'>
            {a.badge}
          </div>
          <h2 className='mt-4 text-3xl font-bold'>{a.title}</h2>
          <p className='mt-4 max-w-prose text-lg text-pretty text-gray-700'>
            {a.p1}
          </p>
          <p className='mt-4 max-w-prose text-lg text-pretty text-gray-700'>
            {a.p2}
          </p>
          <div className='mt-6 border-s-4 border-blue-600 bg-blue-50 px-5 py-6'>
            <blockquote className='max-w-prose text-xl font-bold text-pretty text-blue-800'>
              {a.quote}
            </blockquote>
          </div>
          <a
            href={href('about')}
            className='mt-6 inline-flex min-h-11 max-w-full items-center gap-2 rounded-full border-2 border-blue-200 bg-white px-5 font-semibold text-blue-900 hover:bg-blue-50'
          >
            {a.more}
            <IconArrowRight
              aria-hidden='true'
              className='size-4 rtl:rotate-180'
            />
          </a>
          <h3 className='mt-8 text-lg font-semibold'>{a.follow}</h3>
          <div className='mt-4 flex gap-5'>
            {follow.map((item) => {
              const Icon = followIcons[item.name]
              return (
                <SmartLink
                  key={item.name}
                  href={item.href}
                  className='text-gray-600 hover:text-blue-950'
                >
                  <span className='sr-only'>{item.name}</span>
                  <Icon aria-hidden='true' className='size-8' />
                </SmartLink>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
