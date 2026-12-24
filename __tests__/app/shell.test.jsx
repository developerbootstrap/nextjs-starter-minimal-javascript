import { act, fireEvent, render, screen } from '@testing-library/react'
import { renderToStaticMarkup } from 'react-dom/server'
import AboutPage from '@/app/about/page'
import RootLayout from '@/app/layout'
import NotFound from '@/app/not-found'
import CodeBlock from '@/components/CodeBlock'
import CopyIcon from '@/components/icons/CopyIcon'
import { metadata as aboutMetadata } from '@/app/about/page'
import { metadata as homeMetadata } from '@/app/page'
import { metadata as notFoundMetadata } from '@/app/not-found'
import { metadata as layoutMetadata } from '@/app/layout'
import Navigation from '@/components/Navigation'

jest.mock('next/navigation', () => ({ usePathname: () => '/about' }))

describe('application shell', () => {
  it('marks the current page in the navigation', () => {
    render(<Navigation />)

    expect(screen.getByRole('link', { name: 'About' })).toHaveClass('navigation__link--active')
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Home' })).not.toHaveClass('navigation__link--active')
    expect(screen.getByRole('link', { name: 'Next.js Starter home' })).toHaveAttribute('href', '/')
  })

  it('renders the layout around its children', () => {
    const html = renderToStaticMarkup(
      <RootLayout>
        <p>child content</p>
      </RootLayout>
    )

    expect(html).toContain('lang="en"')
    expect(html).toContain('child content')
  })

  it('renders the about and not-found pages', () => {
    const about = render(<AboutPage />)
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
    about.unmount()

    render(<NotFound />)
    expect(screen.getByRole('heading', { name: 'Page Not Found' })).toBeInTheDocument()
  })
})

describe('page metadata and icons', () => {
  it('defines a title and description for every page', () => {
    const pages = [homeMetadata, aboutMetadata, notFoundMetadata]

    pages.forEach(page => {
      expect(page.title).toEqual(expect.any(String))
      expect(page.title.length).toBeGreaterThan(0)
      expect(page.description).toEqual(expect.any(String))
      expect(page.description.length).toBeGreaterThan(0)
    })
    expect(layoutMetadata.title.default).toContain('Next.js 16')
    expect(notFoundMetadata.title).toBe('Page Not Found')
  })

  it('sizes an icon from its props', () => {
    const { container } = render(<CopyIcon size={24} className='icon' />)

    expect(container.querySelector('svg')).toHaveAttribute('width', '24')
  })

  it('uses a default icon size', () => {
    const { container } = render(<CopyIcon />)

    expect(container.querySelector('svg')).toHaveAttribute('width', '16')
  })
})

describe('CodeBlock', () => {
  let writeText

  beforeEach(() => {
    writeText = jest.spyOn(navigator.clipboard, 'writeText')
  })

  afterEach(() => {
    writeText.mockRestore()
    jest.useRealTimers()
  })

  it('copies the code and then restores the label', async () => {
    jest.useFakeTimers()
    writeText.mockResolvedValue()
    render(<CodeBlock code='npm run dev' title='Start' />)

    await act(async () => fireEvent.click(screen.getByRole('button')))
    expect(writeText).toHaveBeenCalledWith('npm run dev')
    expect(screen.getByText('Copied!')).toHaveAttribute('aria-live', 'polite')

    act(() => jest.advanceTimersByTime(2000))
    expect(screen.getByText('Copy')).toBeInTheDocument()
  })

  it('restarts the label timer on repeated clicks and clears it on unmount', async () => {
    jest.useFakeTimers()
    writeText.mockResolvedValue()
    const { unmount } = render(<CodeBlock code='x' />)

    await act(async () => fireEvent.click(screen.getByRole('button')))
    act(() => jest.advanceTimersByTime(1500))
    await act(async () => fireEvent.click(screen.getByRole('button')))
    act(() => jest.advanceTimersByTime(1500))
    expect(screen.getByText('Copied!')).toBeInTheDocument()

    unmount()
    expect(jest.getTimerCount()).toBe(0)
  })

  it('reports a failed copy', async () => {
    const error = jest.spyOn(console, 'error').mockImplementation(() => {})
    writeText.mockRejectedValue(new Error('denied'))
    render(<CodeBlock code='x' />)

    await act(async () => fireEvent.click(screen.getByRole('button')))

    expect(error).toHaveBeenCalled()
    error.mockRestore()
  })
})
