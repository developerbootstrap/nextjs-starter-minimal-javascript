/**
 * TechCard component displays technology information with name, version, and description
 * @param {Object} props - Component props
 * @param {string} props.name - Technology name
 * @param {string} props.version - Technology version
 * @param {string} props.description - Technology description
 * @returns {JSX.Element} Rendered tech card
 */
export default function TechCard({ name, version, description }) {
  return (
    <div className='tech-card'>
      <div className='tech-card__header'>
        <h3 className='tech-card__name'>{name}</h3>
        <span className='tech-card__version'>{version}</span>
      </div>
      <p className='tech-card__description'>{description}</p>
    </div>
  )
}
