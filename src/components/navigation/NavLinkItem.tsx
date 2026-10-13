import { NavLink } from 'react-router-dom'

interface NavLinkItemProps {
  to: string
  label: string
  onClick?: () => void
}

/**
 * React Router's NavLink sets aria-current="page" on the active link.
 * `onClick` exists for the mobile menu, which must close itself before the
 * destination renders — otherwise it stays open over the new route with body
 * scroll still locked.
 */
export function NavLinkItem({ to, label, onClick }: NavLinkItemProps) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        `block px-3 py-2 text-sm transition-colors duration-150 ${
          isActive ? 'text-text-primary' : 'text-text-secondary hover:text-text-primary'
        }`
      }
    >
      {label}
    </NavLink>
  )
}
