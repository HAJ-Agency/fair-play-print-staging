import { useEffect } from 'react'
import { scrollToTop } from "../helpers/functions.jsx"

import ContactForm from "../components/ContactForm.jsx"
import email from '../img/email.svg'

export default function ContactPage() {

  useEffect(() => {
    scrollToTop()
  }, [])

  return (
    <div className="contact-page">
      <div className="max-width-block">
        <div className="form-info-wrapper">
          <div className='contact-info'>
            <h1 className="clash-font">
              Kontakta oss
            </h1>
            <p>
              Har ni några frågor om våra produkter? Vill ni anmäla intresse till försäljning? Behöver ni reklamera en produkt?  Oavsett ärende så är ni välkomna att kontakta oss via mail. Era mail besvaras vanligtvis inom 24h.
            </p>
            <a href="mailto:info@fairplayprint.se">
              <img src={email} alt="Mail icon" />
              <p>
              info@fairplayprint.se
              </p>
              </a>
          </div>
          <ContactForm />
        </div>
      </div>
    </div>
  )
}
