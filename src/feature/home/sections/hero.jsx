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
      className='relative isolate flex min-h-[calc(100svh-var(--header-height))] items-center bg-[#172554] px-6 text-white lg:px-8'
    >
      {/* Image size comes from the viewport, never from the text: at least as wide
          as the screen and as tall as the first screenful, keeping its aspect
          ratio (mobile 2:3, desktop 16:9). */}
      <div className='absolute inset-0 bg-[url("/hero-bg-mobile.webp")] [background-size:max(100vw,calc((100svh-var(--header-height))*2/3))_auto] bg-top bg-no-repeat md:bg-[url("/hero-bg.webp")] md:[background-size:max(100vw,calc((100svh-var(--header-height))*16/9))_auto]' />
      <div className='absolute inset-0 bg-gradient-to-b from-[#1E3A8A]/10 via-[#1E3A8A]/40 via-20% to-[#172554]/70 to-70%' />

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
