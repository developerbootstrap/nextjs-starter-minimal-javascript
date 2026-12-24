import { Inter } from 'next/font/google'
import Navigation from '@/components/Navigation'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

/**
 * Metadata configuration for the application
 * @type {import('next').Metadata}
 */
export const metadata = {
  title: {
    template: '%s | Next.js Minimal Starter',
    default: 'Next.js 16 Minimal Starter - JavaScript',
  },
  description: 'Minimal Next.js 16 + JavaScript starter template with App Router',
  keywords: ['Next.js', 'JavaScript', 'React', 'Starter', 'Template', 'App Router', 'Minimal'],
  authors: [{ name: 'Developer Bootstrap', url: 'https://developerbootstrap.com' }],
  creator: 'Developer Bootstrap',
  publisher: 'Developer Bootstrap',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://developerbootstrap.com'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://developerbootstrap.com',
    siteName: 'Developer Bootstrap Starters',
    title: 'Next.js 16 Minimal Starter - JavaScript',
    description: 'Minimal Next.js 16 + JavaScript starter template',
  },
  twitter: {
    card: 'summary',
    title: 'Next.js 16 Minimal Starter - JavaScript',
    description: 'Minimal Next.js 16 + JavaScript starter template',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

/**
 * Root layout component that wraps all pages
 * Provides common navigation, styling, and structure
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Child components to render
 * @returns {JSX.Element} Root layout with navigation and footer
 */
export default function RootLayout({ children }) {
  return (
    <html lang='en' suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <Navigation />
        <main className='main'>{children}</main>
        <footer className='footer'>
          <div className='container'>
            <p>
              Built with ❤️ by{' '}
              <a
                href='https://developerbootstrap.com'
                target='_blank'
                rel='noopener noreferrer'
                className='footer__link'
              >
                Developer Bootstrap
              </a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}
