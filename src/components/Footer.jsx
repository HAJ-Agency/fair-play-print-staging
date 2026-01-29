import fairplayLogo from '../img/fairplay-yellow-logo.svg'
import SignUp from './SignUp.jsx'
import FooterMenu from './FooterMenu.jsx'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer>
      <div className='max-width-block has-background'>
        <div className="fairplay-footer">
          <div className='sign-up-and-menu-wrapper'>
            <div className='sign-up-wrapper'>
              <Link to="/">
                <img src={fairplayLogo} alt="Fairplay Logo" />
              </Link>
              <p className='large'>
                Prenumerera på vårt nyhetsbrev för att hålla dig uppdaterad om vad vi gör och vilka nya produkter som lanseras.
              </p>
              <SignUp />
              <p>
                När du börjar prenumerera på nyhetsbrevet accepterar du <Link to="/terms"> Våra villkor</Link> och tillåter att vi skickar uppdateringar till din e-postadress.
              </p>
            </div>
            <FooterMenu />
          </div>
          <div className='footer-divider'>
          <p>
            © Fair Play Print
          </p>
          <div className='links'>
          <Link to="/policy">
            Integritetspolicy
          </Link>
          <Link to="/terms">
            Allmänna köpvillkor
          </Link>
          </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
