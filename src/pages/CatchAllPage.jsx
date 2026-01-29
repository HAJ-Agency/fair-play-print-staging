import { Link } from 'react-router-dom'
import logo from '../img/fairplay-logo.svg'

export default function CatchAllPage() {
  return (
    <div className="catch-all-wrapper">
      <img src={logo} alt="Fairplay logo" />
      <h1 className="clash-font">
        404
      </h1>
      <h3>
        Vi kunde tyvärr inte hitta det du sökte
      </h3>
      <Link to="/">
        Tillbaka till hem 
      </Link>
    </div>
  )
}
