import { render, screen } from '@testing-library/react'
import HomePage from '../../app/page'

describe('HomePage', () => {
  it('renders the hero section', () => {
    render(<HomePage />)

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Next.js 16 Minimal Starter'
    )
    expect(screen.getByText(/Minimal template with JavaScript/)).toBeInTheDocument()
  })

  it('renders the features section', () => {
    render(<HomePage />)

    expect(screen.getByText("What's Included")).toBeInTheDocument()
    expect(screen.getByText('Next.js 16 Ready')).toBeInTheDocument()
    expect(screen.getByText('Security Headers')).toBeInTheDocument()
  })

  it('renders the quick start section', () => {
    render(<HomePage />)

    expect(screen.getByText('Quick Start')).toBeInTheDocument()
    expect(screen.getByText(/Get up and running in seconds/)).toBeInTheDocument()
  })
})
