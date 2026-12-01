import { IconDroplets, IconHeart, IconInfoSmall } from '@tabler/icons-react'

export function Project() {
  return (
    <section
      id='project'
      className='bg-gradient-to-b to-[#EFF6FF] px-6 py-20 md:px-10 md:py-28'
    >
      <div className='mx-auto grid max-w-6xl gap-4 md:grid-cols-2 md:gap-8'>
        <div className='aspect-square'>
          <img
            src='/solar-station.webp'
            srcSet='/solar-station-528.webp 528w, /solar-station-720.webp 720w, /solar-station.webp 1056w'
            sizes='(min-width: 1152px) 528px, (min-width: 768px) 45vw, calc(100vw - 48px)'
            alt='محطة ضخ الماء بالطاقة الشمسية قرب موقع المشروع'
            width={1056}
            height={1056}
            loading='lazy'
            decoding='async'
            className='size-full rounded-2xl object-cover shadow-xl'
          />
        </div>

        <div>
          <h2 className='text-3xl font-bold'>ما الذي نسعى لتحقيقه؟</h2>
          <p className='mt-4 max-w-prose text-lg text-pretty text-gray-700'>
            من خلال هذه الحملة، نسعى إلى حفر بئر عميق جديد في دوار توغزة، حتى
            يخفّ الضغط على البئر الحالي ويصبح للسكان مصدر دائم وكافٍ للماء.
          </p>

          <h3 className='mt-6 text-xl font-bold'>لماذا الآن؟</h3>
          <ul role='list' className='mt-3 space-y-4'>
            {[
              {
                label:
                  'لأن البئر الحالي لا يكفي، والعائلات تنتظر دورها يوماً أو يومين',
                icon: (
                  <IconDroplets className='size-10 rounded-full bg-blue-50 p-2 text-blue-500' />
                ),
              },
              {
                label: 'لأن السكان مستعدون للمساهمة في إنجاح المشروع',
                icon: (
                  <IconHeart className='size-10 rounded-full bg-blue-50 p-2 text-blue-500' />
                ),
              },
              {
                label: 'لأن كل تأخير يعني استمرار المعاناة',
                icon: (
                  <IconInfoSmall className='size-10 rounded-full bg-blue-50 p-1.5 text-blue-500' />
                ),
              },
            ].map(({ label, icon }, index) => {
              return (
                <li
                  key={index}
                  className='flex items-center gap-3 rounded-lg bg-white p-3 shadow-xs'
                >
                  <div>{icon}</div>
                  <div className='text-gray-600'>{label}</div>
                </li>
              )
            })}
          </ul>

          <h3 className='mt-6 text-xl font-bold'>هدفنا؟</h3>
          <p className='mt-3 max-w-prose text-lg text-pretty text-gray-700'>
            أن نوفر للقرى المتضررة مصدرًا مستدامًا وآمنًا للماء الصالح للشرب، يغيّر
            حياتهم من جذورها، ويمنحهم كرامة العيش.
          </p>
        </div>
      </div>
    </section>
  )
}
