import FeatureCard from '@/components/FeatureCard'
import TechCard from '@/components/TechCard'
import CodeBlock from '@/components/CodeBlock'
import GithubIcon from '@/components/icons/GithubIcon'
import CheckIcon from '@/components/icons/CheckIcon'

/**
 * Page metadata configuration
 * @type {import('next').Metadata}
 */
export const metadata = {
  title: 'Home',
  description: 'Next.js 16 minimal starter with JavaScript, App Router, and modern configuration',
}

/**
 * Features data for the feature cards section
 * @type {Array<{icon: string, title: string, description: string}>}
 */
const features = [
  {
    icon: '⚡',
    title: 'Next.js 16 Ready',
    description: 'Latest Next.js with App Router, Server Components, and React 19 support.',
  },
  {
    icon: '🟨',
    title: 'JavaScript + JSDoc',
    description: 'Modern JavaScript with JSDoc comments to document component props.',
  },
  {
    icon: '🛡️',
    title: 'Security Headers',
    description: 'Built-in security headers, CSP, and security best practices configured.',
  },
  {
    icon: '📱',
    title: 'App Router',
    description: 'File-system routing with a shared root layout and nested routes.',
  },
  {
    icon: '🧪',
    title: 'Testing Ready',
    description: 'Jest and React Testing Library configured for component and integration testing.',
  },
  {
    icon: '🔧',
    title: 'Developer Tools',
    description: 'ESLint, Prettier, and Husky for code quality and consistency.',
  },
]

/**
 * Technology stack data for the tech cards section
 * @type {Array<{name: string, version: string, description: string}>}
 */
const techStack = [
  { name: 'Next.js', version: '16', description: 'React framework with App Router' },
  { name: 'React', version: '19', description: 'Latest React with concurrent features' },
  {
    name: 'JavaScript',
    version: 'ES2022',
    description: 'Modern JavaScript with JSDoc',
  },
  { name: 'Zustand', version: '5', description: 'Lightweight state management' },
  { name: 'Jest', version: '30', description: 'Testing framework with React Testing Library' },
]

/**
 * Quick start code snippet for the documentation
 */
const quickStartCode = `# Clone the repository
git clone https://github.com/developerbootstrap/nextjs-starter-minimal-javascript.git my-app

# Navigate to project
cd my-app

# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3000`

/**
 * Home page component
 * Displays hero section, features, tech stack, Next.js features, and quick start guide
 * @returns {JSX.Element} Rendered home page
 */
export default function HomePage() {
  return (
    <div className='home'>
      {/* Hero Section */}
      <section className='hero'>
        <div className='container'>
          <div className='hero__content'>
            <h1 className='hero__title'>Next.js 16 Minimal Starter</h1>
            <p className='hero__subtitle'>
              Minimal template with JavaScript, App Router, and modern tooling
            </p>
            <div className='hero__actions'>
              <a
                href='https://github.com/developerbootstrap/nextjs-starter-minimal-javascript#readme'
                target='_blank'
                rel='noopener noreferrer'
                className='btn btn--primary'
              >
                📚 Documentation
              </a>
              <a
                href='https://github.com/developerbootstrap/nextjs-starter-minimal-javascript'
                target='_blank'
                rel='noopener noreferrer'
                className='btn btn--outline'
              >
                <GithubIcon className='btn__icon' />
                GitHub
              </a>
            </div>
          </div>

          <div className='hero__visual'>
            <div className='hero__badge'>
              <span className='badge badge--success'>✨ Next.js 16</span>
              <span className='badge badge--warning'>🟨 JavaScript</span>
              <span className='badge badge--info'>📱 App Router</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className='features'>
        <div className='container'>
          <h2 className='features__title'>What&apos;s Included</h2>
          <div className='features__grid'>
            {features.map(feature => (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className='tech-stack'>
        <div className='container'>
          <h2 className='tech-stack__title'>Technology Stack</h2>
          <div className='tech-stack__grid'>
            {techStack.map(tech => (
              <TechCard
                key={tech.name}
                name={tech.name}
                version={tech.version}
                description={tech.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Next.js Features Section */}
      <section className='nextjs-features'>
        <div className='container'>
          <h2 className='nextjs-features__title'>Next.js 16 Features</h2>
          <div className='nextjs-features__content'>
            <div className='nextjs-features__text'>
              <p>This starter showcases the latest Next.js 16 capabilities:</p>
              <ul className='nextjs-features__list'>
                <li>
                  <CheckIcon className='nextjs-features__icon' />
                  <strong>App Router:</strong> File-system based routing with a shared root layout
                  and nested routes
                </li>
                <li>
                  <CheckIcon className='nextjs-features__icon' />
                  <strong>Server Components:</strong> Render components on the server for better
                  performance
                </li>
                <li>
                  <CheckIcon className='nextjs-features__icon' />
                  <strong>Metadata API:</strong> Per-page titles and descriptions
                </li>
                <li>
                  <CheckIcon className='nextjs-features__icon' />
                  <strong>Built-in Optimization:</strong> Image, font, and bundle optimization
                </li>
                <li>
                  <CheckIcon className='nextjs-features__icon' />
                  <strong>JavaScript + JSDoc:</strong> Modern JavaScript with declared component
                  props
                </li>
                <li>
                  <CheckIcon className='nextjs-features__icon' />
                  <strong>Security Headers:</strong> Built-in security headers and CSP
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Start Section */}
      <section className='quickstart'>
        <div className='container'>
          <h2 className='quickstart__title'>Quick Start</h2>
          <div className='quickstart__content'>
            <div className='quickstart__text'>
              <p>Get up and running in seconds with this minimal Next.js 16 starter.</p>
              <ol className='quickstart__steps'>
                <li>Clone the repository</li>
                <li>Install dependencies with npm install</li>
                <li>Start development server with npm run dev</li>
                <li>Begin building your Next.js application!</li>
              </ol>
            </div>

            <div className='quickstart__code'>
              <CodeBlock code={quickStartCode} language='bash' />
            </div>
          </div>
        </div>
      </section>

      {/* Discovery Section */}
      <section className='discovery'>
        <div className='container'>
          <div className='discovery__content'>
            <h2>More from Developer Bootstrap</h2>
            <p>
              This is part of the <strong>Developer Bootstrap</strong> collection. Free lessons and
              tools for web developers.
            </p>

            <div className='discovery__grid'>
              <div className='discovery__card'>
                <h3>🎯 Developer Bootstrap</h3>
                <p>Free lessons, how-to guides and browser tools for web developers.</p>
                <a
                  href='https://developerbootstrap.com'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='btn btn--primary'
                >
                  Visit the Site
                </a>
              </div>

              <div className='discovery__card'>
                <h3>📚 Learning Resources</h3>
                <p>Free lessons on modern web development.</p>
                <a
                  href='https://developerbootstrap.com'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='btn btn--outline'
                >
                  Start Learning
                </a>
              </div>

              <div className='discovery__card'>
                <h3>🧑‍💻 More from Developer Bootstrap</h3>
                <p>Follow new starter kits and lessons as they are published.</p>
                <a
                  href='https://developerbootstrap.com'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='btn btn--outline'
                >
                  Visit developerbootstrap.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
