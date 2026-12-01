import { Footer } from './footer'
import { Header } from './header'

export function LayoutDefault({ children }) {
  return (
    <div
      style={{
        '--header-height': '80px',
        '--footer-height': '100px',
      }}
    >
      <a
        href='#main'
        className='sr-only z-50 rounded-full bg-blue-600 font-semibold text-white focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:px-5 focus:py-2'
      >
        انتقل إلى المحتوى
      </a>

      <Header />

      <main
        id='main'
        className='min-h-[calc(100vh-var(--header-height)-var(--footer-height))]'
      >
        {children}
      </main>

      <Footer />
    </div>
  )
}
