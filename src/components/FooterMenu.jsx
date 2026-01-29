import { Link } from 'react-router-dom'

import linkedin from '../img/linkedin.svg'
import instagram from '../img/instagram.svg'
import facebook from '../img/facebook.svg'

export default function FooterMenu() {
  return (
    <div className='footer-menu'>
      <div className='submenu'>
        <h3>Sidor</h3>
        <Link to="/products/kategorier/skapa-sjalv-alla">VÅRA PRODUKTER</Link>
        <Link to="start-selling">BÖRJA SÄLJA</Link>
        <Link to="how-it-works/top">HUR DET FUNGERAR</Link>
        <Link to="about-us">OM OSS</Link>
        <Link to="contact">KONTAKT</Link>
      </div>
      <div className='submenu'>
        <h3>Support</h3>
        <Link to="/how-it-works/faq">VANLIGA FRÅGOR</Link>
        <Link to="/sustainability">HÅLLBART ARBETE</Link>
      </div>
      <div className='submenu'>
        <h3>Följ oss</h3>
        <a href="https://www.instagram.com/fairplayprint?igsh=M3MxczR4Z3d1dHFj" target='_blank'>
          <img src={instagram} alt="Instagram" />
          <p>
            INSTAGRAM
          </p>
          </a>
        <a href="https://www.facebook.com/fairplayprint.se" target='_blank'>
          <img src={facebook} alt="Facebook" />
          <p>
            FACEBOOK
          </p>
          </a>
        <a href="https://se.linkedin.com/in/andershallstrom" target='_blank'>
          <img src={linkedin} alt="Linkedin" />
          <p>
            LINKEDIN
          </p>
        </a>
      </div>
    </div>
  )
}
