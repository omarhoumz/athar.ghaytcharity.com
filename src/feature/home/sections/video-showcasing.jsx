import { IconPlayerPlayFilled } from '@tabler/icons-react'
import { useState } from 'react'
import { CtaAction } from '../../../components/layout/header'

export function VideoShowcasing() {
  const [triggerPlay, setTriggerPlay] = useState(false)

  return (
    <section
      id='campaign'
      className='bg-[#EFF6FF] px-6 py-20 md:px-10 md:py-28'
    >
      <div className='mx-auto flex max-w-6xl flex-col items-center gap-4'>
        <div className='rounded-full bg-blue-100 px-4 py-1.5 text-blue-900'>
          فيديو الحملة
        </div>
        <h2 className='text-center text-4xl font-bold text-gray-800'>
          شاهد الرحلة... و استشعر الحاجة
        </h2>
        <p className='max-w-2xl text-center text-lg text-pretty text-gray-600'>
          في هذا الفيديو، تأخذنا جمعية غيث في جولة حقيقية إلى عمق المعاناة. من
          الطريق الطويل نحو القرى، إلى الآبار التي لا تكفي… ومن صوت الواقع، تولد
          إرادة التغيير.
        </p>

        <div className='mt-4 aspect-video w-full overflow-clip rounded-2xl shadow-md'>
          {triggerPlay ? (
            <video
              src='/flower.webm'
              poster='/video-thumb.webp'
              className='size-full rounded-2xl object-cover shadow'
              controls
              autoPlay
            />
          ) : (
            <div className='relative isolate grid size-full place-items-center bg-gray-600'>
              <img
                src='/video-thumb.webp'
                alt=''
                width={977}
                height={549}
                loading='lazy'
                decoding='async'
                className='absolute inset-0 size-full object-cover opacity-85'
              />
              <button
                onClick={() => setTriggerPlay(true)}
                className='group relative grid size-24 cursor-pointer place-items-center rounded-full bg-white/30 text-white backdrop-blur-sm transition-all hover:backdrop-blur-md'
                aria-label='Play video'
              >
                <IconPlayerPlayFilled
                  size={48}
                  className='transition-transform group-hover:scale-110'
                />
              </button>
            </div>
          )}
        </div>

        <CtaAction className='mt-6 px-10 py-3 text-lg font-medium'>
          شاهد، شارك، وتبرع الآن
        </CtaAction>
      </div>
    </section>
  )
}
