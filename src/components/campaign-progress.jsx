import { campaign } from '../data/campaign'

const fmt = (n) => n.toLocaleString('en-US')

export function CampaignProgress() {
  const { raised, goal } = campaign
  const pct = Math.min(100, Math.round((raised / goal) * 100))

  return (
    <div className='rounded-xl bg-white p-6 shadow-md md:p-8'>
      <div className='flex flex-wrap items-end justify-between gap-2'>
        <p className='text-lg text-gray-600'>
          تم جمع{' '}
          <span className='text-3xl font-bold text-blue-700'>
            {fmt(raised)}
          </span>{' '}
          درهم
        </p>
        <p className='text-gray-600'>
          الهدف: <span className='font-bold text-gray-800'>{fmt(goal)}</span>{' '}
          درهم
        </p>
      </div>
      <div
        role='progressbar'
        aria-label='تقدم الحملة'
        aria-valuemin={0}
        aria-valuemax={goal}
        aria-valuenow={raised}
        aria-valuetext={`${pct}%`}
        className='mt-4 h-4 overflow-hidden rounded-full bg-blue-100'
      >
        <div
          className='h-full rounded-full bg-gradient-to-l from-[#22D3EE] to-[#2563EB]'
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className='mt-3 flex justify-between text-sm text-gray-600'>
        <span>{pct}%</span>
        <span>
          تبقّى <span className='font-bold'>{fmt(goal - raised)}</span> درهم
        </span>
      </div>
    </div>
  )
}

// One-line version for the hero, on a dark photo background.
export function CampaignProgressCompact() {
  const { raised, goal } = campaign
  const pct = Math.min(100, Math.round((raised / goal) * 100))

  return (
    <div className='mx-auto mt-10 max-w-sm'>
      <div
        role='progressbar'
        aria-label='تقدم الحملة'
        aria-valuemin={0}
        aria-valuemax={goal}
        aria-valuenow={raised}
        aria-valuetext={`${pct}%`}
        className='h-2 overflow-hidden rounded-full bg-white/25'
      >
        <div
          className='h-full rounded-full bg-white'
          style={{ width: `${pct}%` }}
        />
      </div>
      <p className='mt-3 text-sm font-medium text-white'>
        تم جمع <span className='font-bold'>{fmt(raised)}</span> درهم من أصل{' '}
        {fmt(goal)} درهم
      </p>
    </div>
  )
}
