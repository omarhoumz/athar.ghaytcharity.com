import { useLocale } from '../../../i18n/locale-context'

export function StatusQuo() {
  const { t } = useLocale()
  const s = t.status
  return (
    <section
      id='status-quo'
      className='bg-gradient-to-b from-[#EFF6FF] px-6 py-20 md:px-10 md:py-28'
    >
      <div className='mx-auto grid max-w-6xl gap-4 md:grid-cols-2 md:gap-8'>
        <div>
          <h2 className='text-3xl font-bold'>{s.title}</h2>
          <p className='mt-4 max-w-prose text-lg text-pretty text-gray-700'>
            {s.text}
          </p>
          <div className='mt-4 border-s-4 border-blue-600 bg-blue-50 px-5 py-6'>
            <blockquote className='max-w-prose text-lg font-medium text-pretty text-gray-700'>
              {s.quote}
            </blockquote>
            <p className='mt-2 text-sm text-gray-600'>
              <cite>{s.cite}</cite>
            </p>
          </div>
          <p className='mt-4 text-xl font-bold text-pretty text-blue-600'>
            {s.conclusion}
          </p>
        </div>
        <div className='aspect-square'>
          <img
            src='/water-point.webp'
            srcSet='/water-point-528.webp 528w, /water-point-720.webp 720w, /water-point.webp 1056w'
            sizes='(min-width: 1152px) 528px, (min-width: 768px) 45vw, calc(100vw - 48px)'
            alt={s.imgAlt}
            width={1056}
            height={1056}
            loading='lazy'
            decoding='async'
            className='size-full rounded-2xl object-cover shadow-xl'
          />
        </div>
      </div>
    </section>
  )
}
