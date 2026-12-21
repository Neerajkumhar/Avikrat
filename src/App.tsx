import { BrowserRouter, useRoutes, type RouteObject } from 'react-router-dom'
import { RootLayout } from './components/layout/RootLayout'
import { ScrollToTop } from './components/layout/ScrollToTop'
import { AppRoutes } from './routes'

/**
 * `useRoutes` rather than <Routes>{AppRoutes}</Routes>.
 *
 * The <Routes> form types its children as ReactNode, and under these
 * @types/react versions RouteObject[] is not assignable to that, so the array
 * form fails to compile. `useRoutes` is the documented consumer of a
 * RouteObject[] and sidesteps the mismatch entirely.
 */
export function AppRoutesRoot() {
  const routes: RouteObject[] = [
    {
      path: '/',
      element: <RootLayout />,
      children: AppRoutes,
    },
  ]

  return useRoutes(routes)
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppRoutesRoot />
    </BrowserRouter>
  )
}

export default App
