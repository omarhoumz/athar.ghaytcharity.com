import { IconCheck, IconCopy } from '@tabler/icons-react'
import { useEffect, useRef, useState } from 'react'
import { useLocale } from '../i18n/locale-context'
import { cn } from '../utils/cn'
import { copyText } from '../utils/copy-text'

export function CopyButton({ value, label, className }) {
  const { t } = useLocale()
  const [copied, setCopied] = useState(false)
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])

  async function copy() {
    if (!(await copyText(value))) return
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button
      type='button'
      onClick={copy}
      className={cn(
        'inline-flex size-8 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 md:h-10 md:w-auto md:px-3',
        className,
      )}
      aria-label={t.donate.copyLabel(label)}
    >
      {copied ? (
        <IconCheck aria-hidden='true' className='size-4 text-green-600' />
      ) : (
        <IconCopy aria-hidden='true' className='size-4' />
      )}
      {/* Icon only on phones; the aria-label names it, and the live text still announces "copied" */}
      <span aria-live='polite' className='max-md:sr-only'>
        {copied ? t.donate.copied : t.donate.copy}
      </span>
    </button>
  )
}
