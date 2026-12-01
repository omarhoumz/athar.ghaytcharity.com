import { IconDroplets, IconHeart, IconInfoSmall } from '@tabler/icons-react'
import { useLocale } from '../../../i18n/locale-context'

const icons = [
  <IconDroplets
    key='d'
    aria-hidden='true'
    className='size-10 rounded-full bg-blue-50 p-2 text-blue-500'
  />,
  <IconHeart
    key='h'
    aria-hidden='true'
    className='size-10 rounded-full bg-blue-50 p-2 text-blue-500'
  />,
  <IconInfoSmall
    key='i'
    aria-hidden='true'
    className='size-10 rounded-full bg-blue-50 p-1.5 text-blue-500'
  />,
]

export function Project() {
  const { t } = useLocale()
  const p = t.project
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
            alt={p.imgAlt}
            width={1056}
            height={1056}
            loading='lazy'
            decoding='async'
            className='size-full rounded-2xl object-cover shadow-xl'
          />
        </div>
        <div>
          <h2 className='text-3xl font-bold'>{p.title}</h2>
          <p className='mt-4 max-w-prose text-lg text-pretty text-gray-700'>
            {p.text}
          </p>
          <h3 className='mt-6 text-xl font-bold'>{p.whyTitle}</h3>
          <ul role='list' className='mt-3 space-y-4'>
            {p.why.map((label, i) => (
              <li
                key={label}
                className='flex items-center gap-3 rounded-lg bg-white p-3 shadow-xs'
              >
                <div>{icons[i]}</div>
                <div className='text-gray-600'>{label}</div>
              </li>
            ))}
          </ul>
          <h3 className='mt-6 text-xl font-bold'>{p.goalTitle}</h3>
          <p className='mt-3 max-w-prose text-lg text-pretty text-gray-700'>
            {p.goalText}
          </p>
        </div>
      </div>
    </section>
  )
}
