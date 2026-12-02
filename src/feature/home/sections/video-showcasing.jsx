import { IconPlayerPlayFilled } from '@tabler/icons-react'
import { useState } from 'react'
import { CtaAction } from '../../../components/layout/header'
import { useLocale } from '../../../i18n/locale-context'

// Vertical (9:16) narrated cut from the November visit, subtitled per language.
// The <video> mounts only after a tap, so visitors who never play it don't
// download the ~6 MB file.
export function VideoShowcasing() {
  const { t, locale } = useLocale()
  const [triggerPlay, setTriggerPlay] = useState(false)
  const v = t.video
  const file = locale === 'ar' ? 'campaign' : `campaign-${locale}`
  const poster = `/${file}-poster.webp`

  return (
    <section
      id='campaign'
      className='bg-[#EFF6FF] px-6 py-20 md:px-10 md:py-28'
    >
      <div className='mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2 md:gap-16'>
        <div className='flex flex-col items-center gap-4 text-center md:items-start md:text-start'>
          <div className='rounded-full bg-blue-100 px-4 py-1.5 text-blue-900'>
            {v.badge}
          </div>
          <h2 className='text-4xl font-bold text-balance text-gray-800'>
            {v.title}
          </h2>
          <p className='max-w-prose text-lg text-pretty text-gray-600'>
            {v.text}
          </p>
          <CtaAction className='mt-4 hidden max-w-full px-10 py-3 text-lg font-medium md:inline-block'>
            {v.cta}
          </CtaAction>
        </div>

        <div className='mx-auto aspect-[9/16] w-full max-w-xs overflow-clip rounded-3xl bg-gray-900 shadow-xl sm:max-w-sm'>
          {triggerPlay ? (
            <video
              src={`/${file}.mp4`}
              poster={poster}
              className='size-full object-cover'
              controls
              autoPlay
              playsInline
            />
          ) : (
            <div className='relative isolate grid size-full place-items-center'>
              <img
                src={poster}
                srcSet={`/${file}-poster-480.webp 480w, ${poster} 720w`}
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
                aria-label={v.play}
              >
                <IconPlayerPlayFilled
                  aria-hidden='true'
                  size={40}
                  className='transition-transform group-hover:scale-110'
                />
              </button>
            </div>
          )}
        </div>

        <CtaAction className='mx-auto px-10 py-3 text-lg font-medium md:hidden'>
          {v.cta}
        </CtaAction>
      </div>
    </section>
  )
}
