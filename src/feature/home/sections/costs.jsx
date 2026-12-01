import { CtaAction } from '../../../components/layout/header'
import { drillingCost, well } from '../../../data/campaign'
import { useLocale } from '../../../i18n/locale-context'
import { cn } from '../../../utils/cn'
import { WellDiagram } from './well-diagram'

export function Costs() {
  const { t, n, dir } = useLocale()
  const c = t.costs
  const money = (x) => `${n(x)} ${t.currency}`
  const items = [
    {
      n: 1,
      name: c.items.drilling,
      detail: c.items.drillingDetail(
        n(well.depthMeters),
        n(well.pricePerMeter),
      ),
      cost: money(drillingCost),
    },
    {
      n: 2,
      name: c.items.pump,
      cost: `${n(well.pump[0])} – ${money(well.pump[1])}`,
    },
    { n: 3, name: c.items.pipes, cost: money(well.pipesAndEquipment) },
    { n: 4, name: c.items.solar, cost: c.existing, existing: true },
    { n: 5, name: c.items.tank, cost: c.existing, existing: true },
  ]

  return (
    <section id='costs' className='bg-white px-6 py-20 md:px-10 md:py-28'>
      <div className='mx-auto max-w-6xl space-y-12'>
        <div className='flex flex-col items-center gap-4'>
          <div className='rounded-full bg-blue-100 px-4 py-1.5 text-blue-900'>
            {c.badge}
          </div>
          <h2 className='text-center text-4xl font-bold text-balance text-gray-800'>
            {c.title}
          </h2>
          <p className='max-w-2xl text-center text-lg text-pretty text-gray-600'>
            {c.text}
          </p>
        </div>

        <div className='grid items-center gap-10 md:grid-cols-2'>
          <WellDiagram label={c.diagramLabel} depthLabel={c.depth} dir={dir} />

          <div className='space-y-6'>
            <ol className='space-y-3'>
              {items.map((item) => (
                <li
                  key={item.n}
                  className={cn(
                    'flex items-center gap-4 rounded-xl p-4',
                    item.existing ? 'bg-gray-50' : 'bg-blue-50',
                  )}
                >
                  <span
                    aria-hidden='true'
                    className={cn(
                      'grid size-8 shrink-0 place-items-center rounded-full border-2 bg-white text-sm font-bold',
                      item.existing
                        ? 'border-gray-400 text-gray-500'
                        : 'border-blue-600 text-blue-700',
                    )}
                  >
                    {item.n}
                  </span>
                  <div className='flex-1'>
                    <p className='font-bold text-gray-800'>{item.name}</p>
                    {item.detail && (
                      <p className='text-sm text-gray-600'>{item.detail}</p>
                    )}
                  </div>
                  <p
                    className={cn(
                      'text-end font-bold',
                      item.existing ? 'text-gray-500' : 'text-blue-800',
                    )}
                  >
                    {item.cost}
                  </p>
                </li>
              ))}
            </ol>

            <div className='rounded-2xl bg-gradient-to-br from-blue-600 to-blue-800 p-6 text-white shadow-lg'>
              <p className='text-2xl font-bold'>
                {c.perMeter(n(well.pricePerMeter))}
              </p>
              <p className='mt-2 text-blue-100'>{c.perMeterText}</p>
              <CtaAction className='mt-5 inline-block bg-white px-6 py-2.5 text-blue-800 hover:bg-blue-50'>
                {c.cta}
              </CtaAction>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
