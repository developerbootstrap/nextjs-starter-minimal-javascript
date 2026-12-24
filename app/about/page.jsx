import TechCard from '@/components/TechCard'
import CodeBlock from '@/components/CodeBlock'
import CheckIcon from '@/components/icons/CheckIcon'

/**
 * About page metadata
 * @type {import('next').Metadata}
 */
export const metadata = {
  title: 'About',
  description: 'Learn more about this Next.js 16 starter kit and its features',
}

/**
 * Technology stack configuration
 * @type {Array<{name: string, version: string, description: string}>}
 */
const techStack = [
  { name: 'Next.js', version: '16', description: 'React framework with App Router and SSR' },
  { name: 'React', version: '19', description: 'Latest React with concurrent features' },
  {
    name: 'JavaScript',
    version: 'ES2022',
    description: 'Modern JavaScript with JSDoc',
  },
  { name: 'Zustand', version: '5', description: 'Lightweight state management solution' },
  { name: 'Jest', version: '30', description: 'Testing framework with RTL integration' },
  { name: 'ESLint', version: '10', description: 'Code linting with Next.js configuration' },
  { name: 'Prettier', version: '3', description: 'Automatic code formatting' },
  { name: 'Husky', version: '9', description: 'Git hooks for quality enforcement' },
]

/**
 * Package.json scripts configuration
 */
const packageScripts = `{
  "dev": "next dev",
  "build": "next build", 
  "start": "next start",
  "lint": "eslint .",
  "test": "jest",
  "test:coverage": "jest --coverage",
  "security:audit": "npm audit --audit-level=high"
}`

/**
 * Project structure documentation
 */
const projectStructure = `app/
├── layout.jsx          # Root layout with metadata
├── page.jsx            # Home page (Server Component)
├── about/
│   └── page.jsx        # About page
└── not-found.jsx       # 404 error page

components/
├── Navigation.jsx      # Navigation component
├── FeatureCard.jsx     # Feature highlight cards
├── TechCard.jsx        # Technology showcase cards
├── CodeBlock.jsx       # Code block with copy functionality
└── icons/              # Icon components

stores/
└── counter.js          # Zustand store example

utils/
└── index.js            # Utility functions

__tests__/
├── app/                # Page and shell tests
├── stores/             # Store tests
├── utils/              # Utility tests
└── setup.js            # Jest setup`

/**
 * About page component
 * Provides comprehensive information about the starter kit
 * @returns {JSX.Element} Rendered about page
 */
export default function AboutPage() {
  return (
    <div className='about'>
      {/* Header */}
      <section className='about-header'>
        <div className='container'>
          <h1 className='about-header__title'>About This Starter</h1>
          <p className='about-header__subtitle'>
            Minimal Next.js 16 + JavaScript starter following modern best practices
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className='about-overview'>
        <div className='container'>
          <h2 className='about-overview__title'>Project Overview</h2>
          <div className='about-overview__content'>
            <p>
              This minimal Next.js starter is designed for developers who need a solid foundation
              for building modern web applications. It includes the latest Next.js 16 features with
              App Router, React 19, and JavaScript configured with sensible defaults.
            </p>
            <p>
              Part of the <strong>Developer Bootstrap</strong> collection, this starter emphasizes
              readability and developer productivity. Every component is written to common best
              practices with JSDoc to document its props.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className='about-features'>
        <div className='container'>
          <h2 className='about-features__title'>Key Features</h2>
          <div className='about-features__grid'>
            <div className='about-features__group'>
              <h3>🚀 Next.js 16 Features</h3>
              <ul className='about-features__list'>
                <li>
                  <CheckIcon className='about-features__icon' />
                  App Router with a shared root layout
                </li>
                <li>
                  <CheckIcon className='about-features__icon' />
                  Server and Client Components
                </li>
                <li>
                  <CheckIcon className='about-features__icon' />
                  Metadata API for page titles
                </li>
                <li>
                  <CheckIcon className='about-features__icon' />
                  Built-in optimization
                </li>
              </ul>
            </div>

            <div className='about-features__group'>
              <h3>🟨 JavaScript + JSDoc</h3>
              <ul className='about-features__list'>
                <li>
                  <CheckIcon className='about-features__icon' />
                  Modern JavaScript ES2022
                </li>
                <li>
                  <CheckIcon className='about-features__icon' />
                  Props documented with JSDoc
                </li>
                <li>
                  <CheckIcon className='about-features__icon' />
                  Comprehensive JSDoc documentation
                </li>
              </ul>
            </div>

            <div className='about-features__group'>
              <h3>🛡️ Security & Quality</h3>
              <ul className='about-features__list'>
                <li>
                  <CheckIcon className='about-features__icon' />
                  Security headers configured
                </li>
                <li>
                  <CheckIcon className='about-features__icon' />
                  ESLint with security rules
                </li>
                <li>
                  <CheckIcon className='about-features__icon' />
                  Dependency audit script included
                </li>
                <li>
                  <CheckIcon className='about-features__icon' />
                  <code>npm audit</code> in the CI workflow
                </li>
              </ul>
            </div>

            <div className='about-features__group'>
              <h3>🧪 Testing & Tools</h3>
              <ul className='about-features__list'>
                <li>
                  <CheckIcon className='about-features__icon' />
                  Jest testing framework
                </li>
                <li>
                  <CheckIcon className='about-features__icon' />
                  React Testing Library
                </li>
                <li>
                  <CheckIcon className='about-features__icon' />
                  Code formatting with Prettier
                </li>
                <li>
                  <CheckIcon className='about-features__icon' />
                  Git hooks with Husky
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className='about-tech'>
        <div className='container'>
          <h2 className='about-tech__title'>Technology Stack</h2>
          <div className='about-tech__grid'>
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

      {/* Project Structure */}
      <section className='about-structure'>
        <div className='container'>
          <h2 className='about-structure__title'>Project Structure</h2>
          <div className='about-structure__content'>
            <div className='about-structure__text'>
              <p>
                The project follows Next.js 16 App Router conventions with a clean, scalable
                structure:
              </p>
            </div>
            <div className='about-structure__code'>
              <CodeBlock code={projectStructure} language='text' />
            </div>
          </div>
        </div>
      </section>

      {/* Scripts */}
      <section className='about-scripts'>
        <div className='container'>
          <h2 className='about-scripts__title'>Available Scripts</h2>
          <div className='about-scripts__content'>
            <div className='about-scripts__text'>
              <p>The starter includes comprehensive npm scripts for development and production:</p>
            </div>
            <div className='about-scripts__code'>
              <CodeBlock code={packageScripts} language='json' />
            </div>
          </div>
        </div>
      </section>

      {/* Getting Started */}
      <section className='about-start'>
        <div className='container'>
          <h2 className='about-start__title'>Getting Started</h2>
          <div className='about-start__content'>
            <div className='about-start__steps'>
              <div className='step'>
                <h3 className='step__title'>1. Clone the Repository</h3>
                <p className='step__description'>
                  Clone this repository to start your new project.
                </p>
              </div>

              <div className='step'>
                <h3 className='step__title'>2. Install Dependencies</h3>
                <p className='step__description'>
                  Run <code>npm install</code> to install all required dependencies.
                </p>
              </div>

              <div className='step'>
                <h3 className='step__title'>3. Start Development</h3>
                <p className='step__description'>
                  Use <code>npm run dev</code> to start the development server at localhost:3000.
                </p>
              </div>

              <div className='step'>
                <h3 className='step__title'>4. Build and Deploy</h3>
                <p className='step__description'>
                  Run <code>npm run build</code> for production builds and deploy to your preferred
                  platform.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Links */}
      <section className='about-links'>
        <div className='container'>
          <h2 className='about-links__title'>Resources & Support</h2>
          <div className='about-links__grid'>
            <a
              href='https://github.com/developerbootstrap/nextjs-starter-minimal-javascript#readme'
              target='_blank'
              rel='noopener noreferrer'
              className='about-links__card'
            >
              <h3>📚 Documentation</h3>
              <p>Setup guide and usage in the README</p>
            </a>

            <a
              href='https://github.com/developerbootstrap/nextjs-starter-minimal-javascript'
              target='_blank'
              rel='noopener noreferrer'
              className='about-links__card'
            >
              <h3>🐙 GitHub Repository</h3>
              <p>Source code, issues, and contribution guidelines</p>
            </a>

            <a
              href='https://developerbootstrap.com'
              target='_blank'
              rel='noopener noreferrer'
              className='about-links__card'
            >
              <h3>🚀 More Starters</h3>
              <p>Explore Developer Bootstrap</p>
            </a>

            <a
              href='https://developerbootstrap.com'
              target='_blank'
              rel='noopener noreferrer'
              className='about-links__card'
            >
              <h3>👥 Developer Bootstrap</h3>
              <p>Free lessons, tools and updates from Developer Bootstrap</p>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
