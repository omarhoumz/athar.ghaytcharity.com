import { IconDroplet } from '@tabler/icons-react'
import { useSyncExternalStore } from 'react'
import { campaign } from '../data/campaign'
import { useLocale } from '../i18n/locale-context'
import { daysUntil, formatDay } from '../utils/dates'

const pctOf = ({ raised, goal }) =>
  Math.min(100, Math.round((raised / goal) * 100))

// Days left depends on today's date: null in the prerendered HTML (server
// snapshot), the real count once hydrated in the browser.
const noSubscribe = () => () => {}
function useDaysLeft() {
  return useSyncExternalStore(
    noSubscribe,
    () => daysUntil(campaign.deadline),
    () => null,
  )
}

function ProgressBar({ className, fillClassName }) {
  const { t } = useLocale()
  const pct = pctOf(campaign)
  return (
    <div
      role='progressbar'
      aria-label={t.progress.aria}
      aria-valuemin={0}
      aria-valuemax={campaign.goal}
      aria-valuenow={campaign.raised}
      aria-valuetext={`${pct}%`}
      className={className}
    >
      <div className={fillClassName} style={{ width: `${pct}%` }} />
    </div>
  )
}

export function Deadline({ className }) {
  const { t, locale } = useLocale()
  const days = useDaysLeft()
  const day = formatDay(campaign.deadline, locale)
  // Prerendered HTML says "runs until"; the browser corrects it after the end.
  if (days !== null && days < 0)
    return <p className={className}>{t.progress.ended(day)}</p>
  return (
    <p className={className}>
      {t.progress.until(day)}
      {days !== null && days >= 0 && (
        <>
          {' · '}
          <span className='font-bold whitespace-nowrap'>
            {t.progress.daysLeft(days)}
          </span>
        </>
      )}
    </p>
  )
}

// Hint that support comes from many people, without a donor count.
function ManyDonors() {
  const { t } = useLocale()
  const tones = [
    'bg-blue-600',
    'bg-cyan-500',
    'bg-blue-400',
    'bg-sky-500',
    'bg-blue-800',
  ]
  return (
    <div className='mt-3 flex items-center gap-3 border-t border-gray-100 pt-3 md:mt-5 md:pt-5'>
      <div
        className='flex shrink-0 -space-x-2 rtl:space-x-reverse'
        aria-hidden='true'
      >
        {tones.map((tone) => (
          <span
            key={tone}
            className={`grid size-6 place-items-center rounded-full ring-2 ring-white md:size-8 ${tone}`}
          >
            <IconDroplet className='size-3.5 text-white md:size-4' />
          </span>
        ))}
        <span className='grid size-6 place-items-center rounded-full bg-blue-50 text-sm font-bold text-blue-800 ring-2 ring-white md:size-8'>
          +
        </span>
      </div>
      <p className='min-w-0 text-xs text-pretty text-gray-600 md:text-sm'>
        {t.progress.donors}
      </p>
    </div>
  )
}

export function CampaignProgress() {
  const { t, n, locale } = useLocale()
  const { raised, goal } = campaign
  const p = t.progress

  return (
    <div className='rounded-xl bg-white p-4 shadow-md md:p-8'>
      <div className='flex flex-wrap items-end justify-between gap-2'>
        <p className='text-gray-600 md:text-lg'>
          {p.raised}{' '}
          <span className='text-2xl font-bold text-blue-700 md:text-3xl'>
            {n(raised)}
          </span>{' '}
          {t.currency}
        </p>
        <p className='text-sm text-gray-600 md:text-base'>
          {p.goal} <span className='font-bold text-gray-800'>{n(goal)}</span>{' '}
          {t.currency}
        </p>
      </div>
      <ProgressBar
        className='mt-3 h-3 overflow-hidden rounded-full bg-blue-100 md:mt-4 md:h-4'
        fillClassName='h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#22D3EE] rtl:bg-gradient-to-l'
      />
      <div className='mt-2 flex flex-wrap justify-between gap-x-2 gap-y-1 text-sm text-gray-600 md:mt-3'>
        <span>
          {pctOf(campaign)}% · {p.updated(formatDay(campaign.updated, locale))}
        </span>
        {raised >= goal ? (
          <span className='font-bold text-green-700'>{p.reached}</span>
        ) : (
          <span>
            {p.remaining} <span className='font-bold'>{n(goal - raised)}</span>{' '}
            {t.currency}
          </span>
        )}
      </div>
      <Deadline className='mt-3 rounded-lg bg-amber-50 px-3 py-1.5 text-center text-sm text-amber-900 md:mt-4 md:px-4 md:py-2 md:text-base' />
      <ManyDonors />
    </div>
  )
}

// Compact version for the hero, on a dark photo background.
export function CampaignProgressCompact() {
  const { t, n } = useLocale()
  return (
    <div className='mx-auto mt-8 max-w-sm'>
      <ProgressBar
        className='h-2 overflow-hidden rounded-full bg-white/25'
        fillClassName='h-full rounded-full bg-white'
      />
      <p className='mt-3 text-sm font-medium text-white'>
        {t.progress.raised}{' '}
        <span className='font-bold'>{n(campaign.raised)}</span> {t.progress.of}{' '}
        {n(campaign.goal)} {t.currency}
      </p>
      <Deadline className='mt-1 text-sm text-white/90' />
    </div>
  )
}
