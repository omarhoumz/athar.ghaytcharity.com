import { IconMenu3, IconX } from '@tabler/icons-react'
import { useRef } from 'react'
import { useLocale } from '../../i18n/locale-context'
import { cn } from '../../utils/cn'
import { LangDropdown } from './lang-dropdown'
import { LangSwitch } from './lang-switch'

function useNavigation() {
  const { t, href } = useLocale()
  // Reading order: first item renders at the start (right in RTL, left in LTR).
  return [
    { name: t.nav.home, href: href('home', '#top') },
    { name: t.nav.campaign, href: href('home', '#campaign') },
    { name: t.nav.project, href: href('home', '#project') },
    { name: t.nav.about, href: href('about') },
    { name: t.nav.contact, href: href('home', '#contact') },
  ]
}

function Logo() {
  const { t, href } = useLocale()
  return (
    <a href={href('home')} className='-m-1.5 p-1.5'>
      <span className='sr-only'>{t.logo}</span>
      {/* Phones get the arch alone, so the header keeps room for the donate
          and menu buttons when the text is enlarged */}
      <img
        alt=''
        src='/logo-mark.svg'
        className='h-12 w-auto sm:hidden'
        height={48}
        width={36}
      />
      <img
        alt=''
        src='/logo.svg'
        className='hidden h-12 w-auto sm:block'
        height={48}
        width={148}
      />
    </a>
  )
}

export function CtaAction({ className, children, ...props }) {
  const { t, href } = useLocale()
  return (
    <a
      href={href('home', '#donate')}
      {...props}
      className={cn(
        'rounded-full bg-blue-600 px-6 py-2 text-sm font-semibold text-white shadow-xs hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600',
        className,
      )}
    >
      {children ?? t.cta}
    </a>
  )
}

export function Header() {
  const { t } = useLocale()
  const navigation = useNavigation()
  // Native <dialog>: focus trap, Escape and inert background come for free.
  const dialog = useRef(null)
  // The button also opens the dialog declaratively (commandfor/command), so the
  // menu works before the JS has loaded on a slow connection. The JS open is
  // only for browsers without Invoker Commands.
  // https://developer.mozilla.org/en-US/docs/Web/API/Invoker_Commands_API
  const open = () => {
    if (!('command' in HTMLButtonElement.prototype)) dialog.current?.showModal()
  }
  const close = () => dialog.current?.close()

  return (
    <header className='relative min-h-(--header-height) bg-white shadow'>
      <nav
        aria-label={t.nav.home}
        className='mx-auto flex max-w-7xl items-center justify-between gap-x-[24px] px-[24px] py-4 lg:px-8'
      >
        <div className='flex shrink-0 lg:flex-1'>
          <Logo />
        </div>
        <div className='hidden lg:flex lg:gap-x-6 xl:gap-x-10'>
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className='text-sm/6 font-semibold text-gray-900'
            >
              {item.name}
            </a>
          ))}
        </div>
        <div className='flex flex-1 items-center justify-end gap-x-2 sm:gap-x-4'>
          <LangDropdown className='hidden sm:block' />
          {/* Fits on one line at normal text sizes; wraps rather than pushing the
              menu button off screen when the text is enlarged */}
          <CtaAction className='px-[24px] text-center leading-tight text-balance' />
        </div>
        <div className='flex lg:hidden'>
          <button
            type='button'
            commandfor='site-menu'
            command='show-modal'
            onClick={open}
            className='-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700'
          >
            <span className='sr-only'>{t.menu.open}</span>
            <IconMenu3 aria-hidden='true' className='size-6' />
          </button>
        </div>
      </nav>

      <dialog
        id='site-menu'
        ref={dialog}
        aria-label={t.menu.open}
        // Click on the backdrop (the dialog element itself) closes it
        onClick={(e) => e.target === e.currentTarget && close()}
        className='my-0 ms-auto me-0 h-dvh max-h-none w-full max-w-none bg-white px-6 py-4 backdrop:bg-gray-900/20 sm:max-w-sm lg:hidden'
      >
        <div className='flex items-center gap-x-6'>
          <Logo />
          <CtaAction className='ms-auto' onClick={close} />
          <button
            type='button'
            commandfor='site-menu'
            command='close'
            onClick={close}
            className='-m-2.5 rounded-md p-2.5 text-gray-700'
          >
            <span className='sr-only'>{t.menu.close}</span>
            <IconX aria-hidden='true' className='size-6' />
          </button>
        </div>
        <div className='mt-6 divide-y divide-gray-500/10'>
          <div className='space-y-2 py-6'>
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={close}
                className='-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-gray-900 hover:bg-gray-50'
              >
                {item.name}
              </a>
            ))}
          </div>
          <LangSwitch className='py-6' />
        </div>
      </dialog>
    </header>
  )
}
