import { IconDroplet } from '@tabler/icons-react'
import { CampaignProgressCompact } from '../../../components/campaign-progress'
import { CtaAction } from '../../../components/layout/header'
import { useLocale } from '../../../i18n/locale-context'

export function Hero() {
  const { t } = useLocale()
  return (
    <section
      id='top'
      // Each language's copy has a different length; the hero is one screen tall
      // and its image is sized from the viewport, so switching doesn't rescale it.
      className='relative isolate flex min-h-[calc(100svh-var(--header-height))] items-center overflow-clip bg-[#172554] px-6 text-white lg:px-8'
    >
      {/* An <img> in the HTML, so the browser finds it on first parse (it's the
          LCP); AVIF where supported, WebP otherwise. Its size comes from the
          viewport, never from the text: at least as wide as the screen and as
          tall as the first screenful, keeping its aspect ratio (mobile 2:3,
          desktop 16:9), pinned to the top centre. */}
      <picture>
        <source
          media='(min-width: 768px)'
          srcSet='/hero-bg.avif'
          type='image/avif'
        />
        <source
          media='(min-width: 768px)'
          srcSet='/hero-bg.webp'
          type='image/webp'
        />
        <source srcSet='/hero-bg-mobile.avif' type='image/avif' />
        <img
          src='/hero-bg-mobile.webp'
          alt=''
          width={720}
          height={1080}
          fetchPriority='high'
          decoding='async'
          className='absolute start-1/2 top-0 -z-10 h-auto w-[max(100vw,calc((100svh-var(--header-height))*2/3))] max-w-none -translate-x-1/2 md:w-[max(100vw,calc((100svh-var(--header-height))*16/9))] rtl:translate-x-1/2'
        />
      </picture>
      <div className='absolute inset-0 -z-10 bg-gradient-to-b from-[#1E3A8A]/10 via-[#1E3A8A]/40 via-20% to-[#172554]/70 to-70%' />

      <div className='relative mx-auto w-full max-w-2xl py-10 sm:py-14'>
        <div className='mb-5 flex justify-center sm:mb-6'>
          <IconDroplet aria-hidden='true' className='size-14 sm:size-16' />
        </div>
        <div className='text-center'>
          <h1 className='text-4xl font-semibold tracking-tight text-balance text-white sm:text-6xl'>
            {t.hero.title}
          </h1>
          <p className='mt-6 text-lg font-medium text-pretty text-white sm:text-xl/8'>
            {t.hero.text}
          </p>
          <div className='mt-8 flex items-center justify-center gap-x-6'>
            <CtaAction className='px-10 py-3 text-lg font-medium'>
              {t.hero.cta}
            </CtaAction>
          </div>
          <CampaignProgressCompact />
        </div>
      </div>
    </section>
  )
}
