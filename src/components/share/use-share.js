import { useEffect, useRef, useState } from 'react'
import { shareText, shareTitle, shareUrl } from './share-data'

// Native share sheet where the browser has one (mostly mobile), otherwise copy
// the link. `copied` stays true briefly so the UI can confirm.
export function useShare() {
  const [copied, setCopied] = useState(false)
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])

  async function copy() {
    await navigator.clipboard.writeText(shareUrl)
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2000)
  }

  async function share() {
    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: shareUrl,
        })
        return
      } catch (error) {
        if (error.name === 'AbortError') return // user closed the sheet
      }
    }
    await copy()
  }

  return { share, copy, copied }
}
