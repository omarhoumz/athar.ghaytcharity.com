import { IconDroplets, IconHeart, IconInfoSmall } from '@tabler/icons-react'
import { navigation } from '../../../components/layout/data/navigation'
import { SmartLink } from '../../../components/smart-link'

export function AboutUs() {
  return (
    <section
      id='about'
      className='bg-gradient-to-b to-[#EFF6FF] px-6 py-20 md:px-10 md:py-28'
    >
      <div className='mx-auto grid max-w-6xl gap-4 md:grid-cols-2 md:gap-8'>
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

        <div className=''>
          <div className='w-fit rounded-full bg-blue-100 px-4 py-1.5 text-blue-900'>
            من نحن
          </div>

          <h2 className='mt-4 text-3xl font-bold'>عن جمعية غيث الخيرية</h2>
          <p className='mt-4 max-w-prose text-lg text-pretty text-gray-700'>
            جمعية غيث للأعمال الاجتماعية هي مبادرة إنسانية مغربية تسعى إلى تحسين
            واقع العيش في المناطق القروية، من خلال مشاريع مستدامة في مجالات
            الماء، الصحة، والتعليم.
          </p>
          <p className='mt-4 max-w-prose text-lg text-pretty text-gray-700'>
            حملتنا الحالية لتمويل حفر بئر في دوار توغزة تنبع من التزامنا بحق
            الجميع في الوصول إلى الماء النقي.
          </p>

          <div className='mt-6 border-s-4 border-blue-600 bg-blue-50 px-5 py-6'>
            <blockquote className='max-w-prose text-xl font-bold text-pretty text-blue-800'>
              لأن الماء حياة... ونحن نؤمن أن لكل إنسان حق فيها.
            </blockquote>
          </div>

          <h3 className='mt-6 text-lg font-semibold'>تابعوا أنشطتنا عبر:</h3>
          <div className='mt-4 flex gap-5'>
            {navigation.follow.map((item) => (
              <SmartLink
                key={item.name}
                href={item.href}
                className='text-gray-600 hover:text-blue-950'
              >
                <span className='sr-only'>{item.name}</span>
                <item.icon aria-hidden='true' className='size-8' />
              </SmartLink>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
