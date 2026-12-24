'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import GithubIcon from './icons/GithubIcon'

/**
 * Navigation links configuration
 * @type {Array<{href: string, label: string}>}
 */
const navigationLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
]

/**
 * Navigation component with brand logo, page links and a GitHub link
 * @returns {JSX.Element} Rendered navigation component
 */
export default function Navigation() {
  const pathname = usePathname()

  return (
    <nav className='navigation' aria-label='Main'>
      <div className='container'>
        <div className='navigation__content'>
          <div className='navigation__brand'>
            <Link href='/' className='navigation__logo' aria-label='Next.js Starter home'>
              <span className='navigation__logo-icon' aria-hidden='true'>
                ⚡
              </span>
              <span className='navigation__logo-text'>Next.js Starter</span>
            </Link>
          </div>

          <div className='navigation__menu'>
            <ul className='navigation__links'>
              {navigationLinks.map(link => (
                <li key={link.href} className='navigation__item'>
                  <Link
                    href={link.href}
                    aria-current={pathname === link.href ? 'page' : undefined}
                    className={`navigation__link ${
                      pathname === link.href ? 'navigation__link--active' : ''
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className='navigation__actions'>
            <a
              href='https://github.com/developerbootstrap/nextjs-starter-minimal-javascript'
              target='_blank'
              rel='noopener noreferrer'
              className='navigation__github'
              title='View on GitHub'
            >
              <GithubIcon size={20} />
              <span className='sr-only'>GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
