import { useLocale } from '../../../i18n/locale-context'

const images = [
  '/impact-health.webp',
  '/impact-education.webp',
  '/impact-community.webp',
]

export function Articles() {
  const { t } = useLocale()
  const s = t.impact
  return (
    <section
      id='impact'
      className='bg-gradient-to-b from-[#ECFEFF] px-6 py-20 md:px-10 md:py-28'
    >
      <div className='mx-auto max-w-6xl space-y-12'>
        <div className='flex flex-col items-center gap-4'>
          <div className='rounded-full bg-blue-100 px-4 py-1.5 text-blue-900'>
            {s.badge}
          </div>
          <h2 className='text-center text-4xl font-bold text-balance text-gray-800'>
            {s.title}
          </h2>
          <p className='max-w-2xl text-center text-lg text-pretty text-gray-600'>
            {s.text}
          </p>
        </div>
        <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 md:gap-8 lg:grid-cols-3'>
          {s.cards.map(({ title, text }, i) => (
            <article
              key={title}
              className='mx-auto max-w-sm overflow-clip rounded-xl bg-white shadow'
            >
              <img
                src={images[i]}
                alt=''
                width={373}
                height={192}
                loading='lazy'
                decoding='async'
                className='h-48 w-full object-cover'
              />
              <div className='p-4'>
                <h3 className='text-xl font-bold text-gray-800'>{title}</h3>
                <p className='mt-2 text-pretty text-gray-600'>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
