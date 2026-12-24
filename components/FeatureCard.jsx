/**
 * FeatureCard component displays a feature with icon, title, and description
 * @param {Object} props - Component props
 * @param {string} props.icon - Feature icon (emoji or text)
 * @param {string} props.title - Feature title
 * @param {string} props.description - Feature description
 * @returns {JSX.Element} Rendered feature card
 */
export default function FeatureCard({ icon, title, description }) {
  return (
    <div className='feature-card'>
      <div className='feature-card__icon'>{icon}</div>
      <div className='feature-card__content'>
        <h3 className='feature-card__title'>{title}</h3>
        <p className='feature-card__description'>{description}</p>
      </div>
    </div>
  )
}
