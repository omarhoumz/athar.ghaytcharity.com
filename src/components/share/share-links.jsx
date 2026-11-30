import { IconCheck, IconLink } from '@tabler/icons-react'
import { cn } from '../../utils/cn'
import { SmartLink } from '../smart-link'
import { shareTargets } from './share-data'
import { useShare } from './use-share'

export function ShareLinks({ className, itemClassName }) {
  const { copy, copied } = useShare()

  return (
    <div
      className={cn('flex flex-wrap items-center gap-x-6 gap-y-4', className)}
    >
      {shareTargets.map(({ name, href, icon: Icon }) => (
        <SmartLink
          key={name}
          href={href}
          className={itemClassName}
          aria-label={`شارك عبر ${name}`}
        >
          <Icon aria-hidden='true' className='size-6' />
        </SmartLink>
      ))}
      <button
        type='button'
        onClick={copy}
        className={cn('cursor-pointer', itemClassName)}
        aria-label='انسخ رابط الحملة'
      >
        {copied ? (
          <IconCheck aria-hidden='true' className='size-6' />
        ) : (
          <IconLink aria-hidden='true' className='size-6' />
        )}
      </button>
      <span role='status' className='sr-only'>
        {copied ? 'تم نسخ الرابط' : ''}
      </span>
    </div>
  )
}
