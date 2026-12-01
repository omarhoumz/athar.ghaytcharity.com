import { IconCheck, IconLink } from '@tabler/icons-react'
import { useLocale } from '../../i18n/locale-context'
import { cn } from '../../utils/cn'
import { SmartLink } from '../smart-link'
import { useShare } from './use-share'

export function ShareLinks({ className, itemClassName }) {
  const { t } = useLocale()
  const { copy, copied, targets } = useShare()

  return (
    <div
      className={cn('flex flex-wrap items-center gap-x-6 gap-y-4', className)}
    >
      {targets.map(({ name, href, icon: Icon }) => (
        <SmartLink
          key={name}
          href={href}
          className={itemClassName}
          aria-label={t.share.via(name)}
        >
          <Icon aria-hidden='true' className='size-6' />
        </SmartLink>
      ))}
      <button
        type='button'
        onClick={copy}
        className={cn('cursor-pointer', itemClassName)}
        aria-label={t.share.copyLink}
      >
        {copied ? (
          <IconCheck aria-hidden='true' className='size-6' />
        ) : (
          <IconLink aria-hidden='true' className='size-6' />
        )}
      </button>
      <span role='status' className='sr-only'>
        {copied ? t.share.linkCopied : ''}
      </span>
    </div>
  )
}
