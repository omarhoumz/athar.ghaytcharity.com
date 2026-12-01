import { IconPlayerPlayFilled } from '@tabler/icons-react'
import { useState } from 'react'
import { CtaAction } from '../../../components/layout/header'

// Vertical (9:16) cut from the November site visit. The <video> mounts only
// after a tap, so the ~6 MB file isn't downloaded by visitors who never play it.
export function VideoShowcasing() {
  const [triggerPlay, setTriggerPlay] = useState(false)

  return (
    <section
      id='campaign'
      className='bg-[#EFF6FF] px-6 py-20 md:px-10 md:py-28'
    >
      <div className='mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2 md:gap-16'>
        <div className='flex flex-col items-center gap-4 text-center md:items-start md:text-start'>
          <div className='rounded-full bg-blue-100 px-4 py-1.5 text-blue-900'>
            فيديو الحملة
          </div>
          <h2 className='text-4xl font-bold text-balance text-gray-800'>
            شاهد الرحلة... واستشعر الحاجة
          </h2>
          <p className='max-w-prose text-lg text-pretty text-gray-600'>
            في هذا الفيديو، يأخذنا أحد متطوعي مبادرة أثر إلى الدوار: سقاية
            واحدة، وبئر لا يكفي، وعائلات تنتظر دورها لملء قواريرها… ومن صوت
            الواقع، تولد إرادة التغيير.
          </p>
          <CtaAction className='mt-4 hidden px-10 py-3 text-lg font-medium md:inline-block'>
            شاهد، شارك، وتبرع الآن
          </CtaAction>
        </div>

        <div className='mx-auto aspect-[9/16] w-full max-w-xs overflow-clip rounded-3xl bg-gray-900 shadow-xl sm:max-w-sm'>
          {triggerPlay ? (
            <video
              src='/campaign.mp4'
              poster='/campaign-poster.webp'
              className='size-full object-cover'
              controls
              autoPlay
              playsInline
            />
          ) : (
            <div className='relative isolate grid size-full place-items-center'>
              <img
                src='/campaign-poster.webp'
                srcSet='/campaign-poster-480.webp 480w, /campaign-poster.webp 720w'
                sizes='(min-width: 640px) 384px, 320px'
                alt=''
                width={720}
                height={1280}
                loading='lazy'
                decoding='async'
                className='absolute inset-0 -z-10 size-full object-cover'
              />
              <button
                onClick={() => setTriggerPlay(true)}
                className='group grid size-20 cursor-pointer place-items-center rounded-full bg-white/30 text-white backdrop-blur-sm transition-all hover:backdrop-blur-md'
                aria-label='شغّل فيديو الحملة'
              >
                <IconPlayerPlayFilled
                  size={40}
                  className='transition-transform group-hover:scale-110'
                />
              </button>
            </div>
          )}
        </div>

        <CtaAction className='mx-auto px-10 py-3 text-lg font-medium md:hidden'>
          شاهد، شارك، وتبرع الآن
        </CtaAction>
      </div>
    </section>
  )
}
