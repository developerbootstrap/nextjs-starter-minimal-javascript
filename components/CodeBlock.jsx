'use client'

import { useEffect, useRef, useState } from 'react'
import CopyIcon from './icons/CopyIcon'
import CheckIcon from './icons/CheckIcon'

/**
 * CodeBlock component displays code with a copy button
 * @param {Object} props - Component props
 * @param {string} props.code - Code content to display
 * @param {string} [props.language='text'] - Programming language label
 * @param {string} [props.title] - Optional title for the code block
 * @returns {JSX.Element} Rendered code block with copy functionality
 */
export default function CodeBlock({ code, language = 'text', title }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  /**
   * Handle code copy to clipboard
   * @returns {Promise<void>}
   */
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Failed to copy code:', error)
    }
  }

  return (
    <div className='code-block'>
      <div className='code-block__header'>
        {title && <span className='code-block__title'>{title}</span>}
        <span className='code-block__language'>{language}</span>
        <button
          onClick={handleCopy}
          className='code-block__copy'
          title={copied ? 'Copied!' : 'Copy code'}
          type='button'
        >
          {copied ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
          <span aria-live='polite'>{copied ? 'Copied!' : 'Copy'}</span>
        </button>
      </div>
      <pre
        className='code-block__content'
        tabIndex={0}
        role='region'
        aria-label={title ?? `${language} code`}
      >
        <code className={`language-${language}`}>{code}</code>
      </pre>
    </div>
  )
}
