import { useEffect, useRef, useState } from 'react'
import { useLocale } from '../../i18n/locale-context'
import { copyText } from '../../utils/copy-text'
import { shareFor } from './share-data'

// Native share sheet where the browser has one (mostly mobile), otherwise copy
// the link. `copied` stays true briefly so the UI can confirm.
export function useShare() {
  const { locale } = useLocale()
  const data = shareFor(locale)
  const [copied, setCopied] = useState(false)
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])

  async function copy() {
    if (!(await copyText(data.url))) return
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2000)
  }

  async function share() {
    if (navigator.share) {
      try {
        await navigator.share({
          title: data.title,
          text: data.text,
          url: data.url,
        })
        return
      } catch (error) {
        if (error.name === 'AbortError') return // user closed the sheet
      }
    }
    await copy()
  }

  return { share, copy, copied, targets: data.targets }
}
