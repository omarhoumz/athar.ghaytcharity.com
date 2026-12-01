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
  reference: 'حملة الآبار',
}

export function Donate() {
  const { t } = useLocale()
  const d = t.donate
  const { share, copied } = useShare()

  return (
    <section
      id='donate'
      className='bg-gradient-to-b from-[#EFF6FF] to-[#ECFEFF] px-6 py-20 md:px-10 md:py-28'
    >
      <div className='mx-auto max-w-6xl space-y-12'>
        <div className='flex flex-col items-center gap-4'>
          <div className='rounded-full bg-blue-100 px-4 py-1.5 text-blue-900'>
            {d.badge}
          </div>
          <h2 className='text-center text-4xl font-bold text-balance text-gray-800'>
            {d.title}
          </h2>
          <p className='max-w-2xl text-center text-lg text-pretty text-gray-600'>
            {d.text}
          </p>
        </div>

        <CampaignProgress />

        <div className='relative isolate flex w-full flex-col gap-6 overflow-clip rounded-xl bg-white p-6 shadow-md md:p-9'>
          <div className='absolute start-0 top-0 h-1 w-full bg-gradient-to-r from-[#22D3EE] to-[#2563EB]' />
          <h3 className='text-2xl font-bold text-gray-800'>{d.bankTitle}</h3>

          <dl className='space-y-4'>
            {Object.entries(bank).map(([key, value]) => {
              const label = d.fields[key]
              return (
                <div
                  key={key}
                  className='flex flex-col gap-3 rounded bg-gray-100 p-3 text-lg md:flex-row md:items-center'
                >
                  <dt className='font-bold md:min-w-40'>{label}</dt>
                  <dd className='flex flex-1 flex-col gap-3 md:flex-row md:items-center md:justify-between'>
                    {value ? (
                      <>
                        <span
                          className='break-all text-gray-700'
                          // Account details read left to right in every language
                          dir={
                            key === 'name' || key === 'reference'
                              ? 'auto'
                              : 'ltr'
                          }
                        >
                          {value}
                        </span>
                        <CopyButton
                          value={value}
                          label={label.replace(/\s*:\s*$/, '')}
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
