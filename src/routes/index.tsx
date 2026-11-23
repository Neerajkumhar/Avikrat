import type { RouteObject } from 'react-router-dom'
import Home from '../pages/Home'
import Technology from '../pages/Technology'
import Models from '../pages/Models'
import QwenModel from '../pages/QwenModel'
import Benchmarks from '../pages/Benchmarks'
import Research from '../pages/Research'
import Solutions from '../pages/Solutions'
import CustomDeployments from '../pages/CustomDeployments'
import Company from '../pages/Company'
import Interns from '../pages/Interns'
import Resources from '../pages/Resources'
import Contact from '../pages/Contact'
import NotFound from '../pages/NotFound'

/**
 * Paths are relative: these render inside the `RootLayout` route and inherit
 * its `/`. The catch-all must stay last or it swallows every route below it.
 */
export const AppRoutes: RouteObject[] = [
  { index: true, element: <Home /> },
  { path: 'technology', element: <Technology /> },
  { path: 'models', element: <Models /> },
  // Literal before the `models` sibling so it is not swallowed by it.
  { path: 'models/qwen3-1.7b', element: <QwenModel /> },
  { path: 'benchmarks', element: <Benchmarks /> },
  { path: 'research', element: <Research /> },
  { path: 'solutions', element: <Solutions /> },
  { path: 'customdeployments', element: <CustomDeployments /> },
  { path: 'company', element: <Company /> },
  { path: 'interns', element: <Interns /> },
  { path: 'resources', element: <Resources /> },
  { path: 'contact', element: <Contact /> },
  { path: '*', element: <NotFound /> },
]
