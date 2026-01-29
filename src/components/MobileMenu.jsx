import fairplayLogo from '../img/fairplay-logo.svg'
import login from '../img/login.svg'
import checkout from '../img/checkout.svg'
import cross from '../img/cross.svg'
import Button from './Button.jsx'

import { Link } from 'react-router-dom'

export default function MobileMenu({ setIsOpen, setOpenBasket, setOpenLogin, cartAmount }) {

  const openSideMenu = (callback) => {
    setIsOpen(false)
    callback(true)
  }

  return (
    <div className='fairplay-mobile-menu'>
      <div className='logo-and-cross'>
      <Link onClick={() => setIsOpen(false)} href="/">
        <img src={fairplayLogo} className='logo' alt="Fairplay logo" />
      </Link>
      <button onClick={() => setIsOpen(false)} className='cross'>
        <img src={cross} alt="Close menu" />
      </button>
      </div>
      <div className='menu'>
        <Link onClick={() => setIsOpen(false)} className='item' to='products/kategorier/skapa-sjalv-alla'>
          PRODUKTER
        </Link>
        <Link onClick={() => setIsOpen(false)} className='item' to='start-selling'>
          BÖRJA SÄLJA
        </Link>
        <Link onClick={() => setIsOpen(false)} className='item' to='how-it-works/top'>
          HUR DET FUNGERAR
        </Link>
        <Link onClick={() => setIsOpen(false)} className='item' to='about-us'>
          OM OSS
        </Link>
        <Link onClick={() => setIsOpen(false)} className='item' to='contact'>
          KONTAKT
        </Link>
       </div>
       <div className='login-checkout'>
        <Button
          icon={login}
          name={'LOGGA IN'}
          color={'#274F3E'}
          action={() => openSideMenu(setOpenLogin)}
        />
        <Button
          icon={checkout}
          name={'VARUKORG'}
          color={'#274F3E'}
          action={() => openSideMenu(setOpenBasket)}
        />
        <div className='cart-amount-wrapper'>
          {cartAmount &&
            <div className='cart-indicator'>
              <p className='clash-font'>
                {cartAmount}
              </p>
            </div>
          }
        </div>
       </div>
    </div>
  )
}
