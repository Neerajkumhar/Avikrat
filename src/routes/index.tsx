import type { RouteObject } from 'react-router-dom'
import Home from '../pages/Home'
import Technology from '../pages/Technology'
import Models from '../pages/Models'
import Products from '../pages/Products'
import Company from '../pages/Company'
import Contact from '../pages/Contact'
import NotFound from '../pages/NotFound'

/**
 * Essential routes only. Removed: Benchmarks, Research, Solutions,
 * CustomDeployments, Interns, Resources, QwenModel. The catch-all stays last.
 */
export const AppRoutes: RouteObject[] = [
  { index: true, element: <Home /> },
  { path: 'technology', element: <Technology /> },
  { path: 'models', element: <Models /> },
  { path: 'products', element: <Products /> },
  { path: 'product', element: <Products /> },
  { path: 'company', element: <Company /> },
  { path: 'contact', element: <Contact /> },
  { path: '*', element: <NotFound /> },
]
