import { Outlet } from 'react-router-dom'
import { Header } from '../navigation/Header'
import { Footer } from '../footer/Footer'
import { Preloader } from './Preloader'

export function RootLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-surface text-text-primary">
      <Preloader />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:text-accent-contrast"
      >
        Skip to main content
      </a>

      <Head />

      <Header />

      <main id="main" className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}

function Head() {
  return (
    <>
      <link rel="icon" type="image/svg+xml" href="/img/12-favicon.svg" />
      <link rel="icon" type="image/png" href="/img/12-favicon.svg" sizes="32x32" />
      <link rel="apple-touch-icon" href="/img/12-favicon.svg" sizes="180x180" />
      <link rel="manifest" href="/site.webmanifest" />
    </>
  )
}
