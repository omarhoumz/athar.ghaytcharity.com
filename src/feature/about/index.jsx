import { IconArrowLeft, IconExternalLink } from '@tabler/icons-react'
import { LayoutDefault } from '../../components/layout/layout-default'
import { SmartLink } from '../../components/smart-link'
import { useLocale } from '../../i18n/locale-context'

// PRE-RELEASE: legal details, team and past projects come from the association.
// Empty values render as "coming soon".
const legal = {
  name: 'جمعية غيث للأعمال الاجتماعية',
  status: null,
  registration: null,
  founded: null,
  seat: null,
}
const team = [] // { name, role, photo }
const pastProjects = [] // { title, year, text, image }

function Pending() {
  const { t } = useLocale()
  return <span className='text-gray-600 italic'>{t.aboutPage.pending}</span>
}

export function AboutPage() {
  const { t, href } = useLocale()
  const a = t.aboutPage

  return (
    <LayoutDefault>
      <section className='bg-gradient-to-b from-[#EFF6FF] px-6 pt-16 pb-12 md:px-10 md:pt-24'>
        <div className='mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2'>
          <div>
            <div className='w-fit rounded-full bg-blue-100 px-4 py-1.5 text-blue-900'>
              {a.badge}
            </div>
            <h1 className='mt-4 text-4xl font-bold text-balance text-gray-800 md:text-5xl'>
              {a.title}
            </h1>
            <p className='mt-6 max-w-prose text-lg text-pretty text-gray-700'>
              {a.intro}
            </p>
            <SmartLink
              href='https://ghaytcharity.com/'
              className='mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-blue-200 bg-white px-5 font-semibold text-blue-900 hover:bg-blue-50'
            >
              {a.website}
              <IconExternalLink aria-hidden='true' className='size-4' />
            </SmartLink>
          </div>
          <img
            src='/team.webp'
            srcSet='/team-528.webp 528w, /team-720.webp 720w, /team.webp 1056w'
            sizes='(min-width: 1152px) 528px, (min-width: 768px) 45vw, calc(100vw - 48px)'
            alt={a.imgAlt}
            width={1056}
            height={792}
            fetchPriority='high'
            className='aspect-[4/3] w-full rounded-2xl object-cover shadow-xl'
          />
        </div>
      </section>

      <div className='px-6 md:px-10'>
        <div className='mx-auto max-w-6xl space-y-16 pt-4 pb-20'>
          <section aria-labelledby='legal'>
            <h2 id='legal' className='text-2xl font-bold text-gray-800'>
              {a.legalTitle}
            </h2>
            <dl className='mt-6 divide-y divide-gray-100 rounded-xl bg-white shadow-sm ring-1 ring-gray-100'>
              {Object.entries(legal).map(([key, value]) => (
                <div
                  key={key}
                  className='flex flex-col gap-1 px-5 py-4 sm:flex-row sm:gap-6'
                >
                  <dt className='font-semibold text-gray-700 sm:w-48'>
                    {a.legal[key]}
                  </dt>
                  <dd className='text-gray-800'>{value ?? <Pending />}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby='team'>
            <h2 id='team' className='text-2xl font-bold text-gray-800'>
              {a.teamTitle}
            </h2>
            {team.length ? (
              <ul
                role='list'
                className='mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3'
              >
                {team.map((m) => (
                  <li
                    key={m.name}
                    className='rounded-xl bg-white p-5 shadow-sm ring-1 ring-gray-100'
                  >
                    {m.photo && (
                      <img
                        src={m.photo}
                        alt=''
                        width={96}
                        height={96}
                        className='size-24 rounded-full object-cover'
                      />
                    )}
                    <p className='mt-4 font-bold'>{m.name}</p>
                    <p className='text-gray-600'>{m.role}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className='mt-4'>
                <Pending />
              </p>
            )}
          </section>

          <section aria-labelledby='projects'>
            <h2 id='projects' className='text-2xl font-bold text-gray-800'>
              {a.projectsTitle}
            </h2>
            {pastProjects.length ? (
              <ul role='list' className='mt-6 space-y-6'>
                {pastProjects.map((p) => (
                  <li
                    key={p.title}
                    className='rounded-xl bg-white p-5 shadow-sm ring-1 ring-gray-100'
                  >
                    <p className='font-bold'>
                      {p.title}{' '}
                      {p.year && (
                        <span className='font-normal text-gray-500'>
                          · {p.year}
                        </span>
                      )}
                    </p>
                    <p className='mt-2 text-gray-700'>{p.text}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className='mt-4'>
                <Pending />
              </p>
            )}
          </section>

          <a
            href={href('home', '#donate')}
            className='inline-flex min-h-11 items-center gap-2 rounded-full bg-blue-600 px-6 font-semibold text-white hover:bg-blue-500'
          >
            <IconArrowLeft
              aria-hidden='true'
              className='size-4 rtl:rotate-180'
            />
            {a.back}
          </a>
        </div>
      </div>
    </LayoutDefault>
  )
}
