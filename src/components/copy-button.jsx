import { IconCheck, IconCopy } from '@tabler/icons-react'
import { useEffect, useRef, useState } from 'react'

export function CopyButton({ value, label }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])

  async function copy() {
    await navigator.clipboard.writeText(value)
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button
      type='button'
      onClick={copy}
      className='inline-flex min-h-10 cursor-pointer items-center gap-1.5 self-start rounded-lg border border-gray-300 bg-white px-3 text-sm font-medium text-gray-700 hover:bg-gray-50 md:self-auto'
      aria-label={`انسخ ${label}`}
    >
      {copied ? (
        <IconCheck aria-hidden='true' className='size-4 text-green-600' />
      ) : (
        <IconCopy aria-hidden='true' className='size-4' />
      )}
      <span aria-live='polite'>{copied ? 'تم النسخ' : 'نسخ'}</span>
    </button>
  )
}
