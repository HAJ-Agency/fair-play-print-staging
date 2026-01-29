import { Link } from 'react-router-dom'
import { useState } from 'react'

export default function Button({ bgColor, color, link, name, action, hasBorder, borderColor, classList, icon, hoverColor }) {
  const [background, setBackground] = useState(bgColor)

  const baseClassName = hasBorder ? 'fairplay-btn has-border' : 'fairplay-btn';
  const combinedClassName = `${baseClassName} ${classList || ''}`;

  return (
    <Link style={{ 
      backgroundColor: background, 
      color: color ? color : 'white',
      borderColor: borderColor ? borderColor : 'white'
      }} 
      className={combinedClassName}
      onClick={action ? action : ''}
      onMouseEnter={hoverColor ? () => setBackground(hoverColor) : () => setBackground(bgColor)} 
      onMouseLeave={() => setBackground(bgColor)}
      to={link ? link : ''}
    > 
      {icon && 
        <img src={icon} alt="Button icon" />
      }
      {name}
    </Link>
  )
}
