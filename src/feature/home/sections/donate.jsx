import {
  IconBrandWhatsapp,
  IconCheck,
  IconHeart,
  IconMessageCircle,
  IconShare,
} from '@tabler/icons-react'
import { CampaignProgress } from '../../../components/campaign-progress'
import { CopyButton } from '../../../components/copy-button'
import { useShare } from '../../../components/share/use-share'
import { contact } from '../../../data/contact'
import { useLocale } from '../../../i18n/locale-context'
import { cn } from '../../../utils/cn'

// PRE-RELEASE: real values from the association. null renders a translated
// "coming soon" and gets no copy button.
const bank = {
  name: 'جمعية غيث للأعمال الاجتماعية',
  account: null,
  bank: null,
  code: null,
  iban: null,
  swift: null,
  reference: 'حفر بئر',
}

export function Donate() {
  const { t } = useLocale()
  const d = t.donate
  const { share, copied } = useShare()

  return (
    <section
      id='donate'
      className='bg-gradient-to-b from-[#EFF6FF] to-[#ECFEFF] px-6 py-10 md:px-10 md:py-28'
    >
      {/* Tight on phones so the bank card header shows on the first screen */}
      <div className='mx-auto max-w-6xl space-y-5 md:space-y-12'>
        <div className='flex flex-col items-center gap-2 md:gap-4'>
          <div className='rounded-full bg-blue-100 px-4 py-1 text-sm text-blue-900 md:py-1.5 md:text-base'>
            {d.badge}
          </div>
          <h2 className='text-center text-3xl font-bold text-balance text-gray-800 md:text-4xl'>
            {d.title}
          </h2>
          <p className='max-w-2xl text-center text-pretty text-gray-600 md:text-lg'>
            {d.text}
          </p>
        </div>

        <CampaignProgress />

        <div
          id='bank'
          className='relative isolate flex w-full scroll-mt-4 flex-col gap-4 overflow-clip rounded-xl bg-white p-5 shadow-md md:gap-6 md:p-9'
        >
          <div className='absolute start-0 top-0 h-1 w-full bg-gradient-to-r from-[#22D3EE] to-[#2563EB]' />
          <h3 className='text-xl font-bold text-gray-800 md:text-2xl'>
            {d.bankTitle}
          </h3>

          {/* Phones: short fields pair up two per row, so the card fits one screen */}
          <dl className='grid grid-cols-2 gap-2 md:grid-cols-1 md:gap-4'>
            {Object.entries(bank).map(([key, value]) => {
              const label = d.fields[key]
              const isText = key === 'name' || key === 'reference'
              const wide = ['name', 'account', 'iban'].includes(key)
              return (
                <div
                  key={key}
                  className={cn(
                    wide && 'col-span-2 md:col-span-1',
                    'relative flex min-w-0 flex-col gap-0.5 rounded bg-gray-100 px-3 py-2 md:flex-row md:items-center md:gap-3 md:p-3 md:text-lg',
                  )}
                >
                  <dt className='min-h-7 pe-9 text-sm font-bold text-gray-800 md:min-h-0 md:min-w-40 md:pe-0 md:text-lg'>
                    {label}
                  </dt>
                  <dd className='flex flex-1 items-center justify-between gap-3 md:min-h-10'>
                    {value ? (
                      <>
                        <span
                          className={cn(
                            'font-medium text-gray-800 md:font-normal md:text-gray-700',
                            isText ? 'break-words' : '[overflow-wrap:anywhere]',
                          )}
                          // Account details read left to right in every language
                          dir={isText ? 'auto' : 'ltr'}
                        >
                          {value}
                        </span>
                        {/* Phones: pinned to the cell's top corner so the value gets the full width */}
                        <CopyButton
                          value={value}
                          label={label.replace(/\s*:\s*$/, '')}
                          className='absolute end-1 top-1 md:static'
                        />
                      </>
                    ) : (
                      <span className='text-gray-600 italic'>
                        {t.aboutPage.pending}
                      </span>
                    )}
                  </dd>
                </div>
              )
            })}
          </dl>
          <p className='text-sm text-gray-600'>{d.abroad}</p>

          {contact.whatsapp && (
            <a
              href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(d.receiptMessage)}`}
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-xl bg-green-600 px-5 font-semibold text-white hover:bg-green-700'
            >
              <IconBrandWhatsapp aria-hidden='true' className='size-5' />
              {d.receipt}
            </a>
          )}
        </div>

        <div className='flex flex-wrap items-center justify-center gap-3 md:gap-4'>
          <Button icon={<IconShare />} href='#contact'>
            {d.media}
          </Button>
          <Button icon={<IconHeart />} outlined href='#contact'>
            {d.other}
          </Button>
          <Button
            icon={copied ? <IconCheck /> : <IconMessageCircle />}
            outlined
            onClick={share}
          >
            {copied ? d.linkCopied : d.share}
          </Button>
        </div>
      </div>
    </section>
  )
}

// Renders a link when given href (scrolls to a section), otherwise a button.
function Button({
  children,
  icon,
  outlined = false,
  type = 'button',
  href,
  onClick,
}) {
  const className = cn(
    'rounded-xl border-2 px-5 py-3 text-sm font-medium transition-colors duration-75 not-disabled:cursor-pointer',
    outlined
      ? 'border-blue-200 bg-white text-blue-900 hover:bg-blue-50'
      : 'border-blue-600 bg-blue-600 text-white shadow-md hover:border-blue-800 hover:bg-blue-800',
    { 'flex items-center gap-2.5 [&>svg]:size-4': !!icon },
  )
  if (href)
    return (
      <a href={href} className={className}>
        {icon}
        {children}
      </a>
    )
  return (
    <button className={className} type={type} onClick={onClick}>
      {icon}
      {children}
    </button>
  )
}
