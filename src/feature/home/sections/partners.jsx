import { useLocale } from '../../../i18n/locale-context'

const logos = [
  { src: '/logo/dar-shabab.webp', alt: 'Maison des Jeunes' },
  { src: '/logo/dhl.webp', alt: 'DHL' },
  { src: '/logo/nadi-tawasol.webp', alt: 'Nadi Tawasol' },
  { src: '/logo/warid.webp', alt: 'Warid' },
]

export function Partners() {
  const { t } = useLocale()
  return (
    <section id='partners' className='px-6 py-20 md:px-10 md:py-28'>
      <div className='mx-auto max-w-6xl space-y-12'>
        <div className='flex flex-col items-center gap-4'>
          <div className='rounded-full bg-blue-100 px-4 py-1.5 text-blue-900'>
            {t.partners.badge}
          </div>
          <h2 className='text-center text-4xl font-bold text-gray-800'>
            {t.partners.title}
          </h2>
          <p className='max-w-2xl text-center text-lg text-pretty text-gray-600'>
            {t.partners.text}
          </p>
        </div>
        <div
          className='mx-auto grid max-w-4xl gap-x-8 gap-y-12 sm:gap-x-10 sm:gap-y-14'
          style={{
            gridTemplateColumns: 'repeat(auto-fit, minmax(148px, 1fr))',
          }}
        >
          {logos.map(({ src, alt }) => (
            <div
              key={src}
              className='mx-auto grid size-36 place-items-center overflow-clip rounded bg-white p-4 shadow'
            >
              <img
                alt={alt}
                src={src}
                width={144}
                height={144}
                loading='lazy'
                decoding='async'
                className='max-h-36 w-full object-contain'
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
