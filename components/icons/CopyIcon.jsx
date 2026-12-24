/**
 * CopyIcon component - displays a copy/duplicate icon
 * @param {Object} props - Component props
 * @param {string} [props.className=''] - Additional CSS classes
 * @param {number} [props.size=16] - Icon size in pixels
 * @returns {JSX.Element} Rendered copy icon
 */
export default function CopyIcon({ className = '', size = 16 }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
      aria-hidden='true'
    >
      <rect width='14' height='14' x='8' y='8' rx='2' ry='2' />
      <path d='M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2' />
    </svg>
  )
}
