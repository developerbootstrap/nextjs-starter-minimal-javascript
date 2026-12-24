import Link from 'next/link'

/**
 * 404 page metadata
 * @type {import('next').Metadata}
 */
export const metadata = {
  title: 'Page Not Found',
  description: 'The page you are looking for could not be found.',
}

/**
 * 404 Not Found page component
 * Displayed when a user navigates to a page that doesn't exist
 * @returns {JSX.Element} Rendered 404 error page with navigation options
 */
export default function NotFound() {
  return (
    <div className='not-found'>
      <div className='container'>
        <div className='not-found__content'>
          <div className='not-found__visual'>
            <div className='not-found__icon'>404</div>
          </div>

          <div className='not-found__text'>
            <h1 className='not-found__title'>Page Not Found</h1>
            <p className='not-found__description'>
              The page you are looking for might have been removed, had its name changed, or is
              temporarily unavailable.
            </p>

            <div className='not-found__actions'>
              <Link href='/' className='btn btn--primary'>
                🏠 Go Home
              </Link>
              <Link href='/about' className='btn btn--outline'>
                📖 Learn More
              </Link>
            </div>
          </div>
        </div>

        <div className='not-found__suggestions'>
          <h2 className='not-found__suggestions-title'>What you can do:</h2>
          <ul className='not-found__suggestions-list'>
            <li>Check the URL for any typos</li>
            <li>
              Go back to the{' '}
              <Link href='/' className='not-found__link'>
                homepage
              </Link>
            </li>
            <li>
              Learn more{' '}
              <Link href='/about' className='not-found__link'>
                about this starter
              </Link>
            </li>
            <li>
              Explore the{' '}
              <a
                href='https://developerbootstrap.com'
                target='_blank'
                rel='noopener noreferrer'
                className='not-found__link'
              >
                documentation
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
