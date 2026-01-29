import { useState, useRef } from 'react'

import phone from '../img/phone-green.svg'
import email from '../img/email-green.svg'

import emailjs from '@emailjs/browser'

export default function RegistrationForm() {
  const [application, setApplication] = useState({firstName: '', lastName: '', association: '', phone: '', email: '', message: ''})
  const [error, setError] = useState(false)
  const [applicationSent, setApplicationSent] = useState(false)
 
  const emailService = import.meta.env.VITE_EMAIL_SERVICE
  const foundationFormTemplate = import.meta.env.VITE_FOUNDATION_FORM_TEMPLATE
  const publicEmailKey = import.meta.env.VITE_EMAIL_PUBLIC_KEY

  const form = useRef()
  
  const setApplicationData = (field, value) => {
    setApplication({...application, [field]: value})
   }

   const sendApplication = (e) => {
    e.preventDefault();

    if (application.email.length && application.email.includes('@') && application.firstName.length && application.lastName.length && application.association.length && application.phone.length && application.message.length) {
      setError(false)
      emailjs
      .sendForm(emailService, foundationFormTemplate, form.current, {
        publicKey: publicEmailKey,
      })
      .then(
        () => {
          const clearedApplication = Object.keys(application).map(key => [key, ''])
          setApplication(clearedApplication)
          setApplicationSent(true)
        },
        (error) => {
          console.log('FAILED...', error.text);
        },
      );
    } else {
      setError(true)
    }
  }

  return (
    <form ref={form} className='foundation-form' onSubmit={sendApplication}>
      <div className='inputs-wrapper'>
        <div className='simple-input'>
          <label htmlFor="">Förnamn</label>
          <input type="text" name="user_firstname" onChange={(e) => setApplicationData('firstName', e.target.value)} value={application.firstName ? application.firstName : ''} />
        </div>
        <div className='simple-input'>
          <label htmlFor="">Efternamn</label>
          <input type="text" name="user_lastname" onChange={(e) => setApplicationData('lastName', e.target.value)} value={application.lastName ? application.lastName : ''} />
        </div>
      </div>
      <div className='simple-input long'>
        <label htmlFor="">Förening</label>
        <input type="text" name="user_association" onChange={(e) => setApplicationData('association', e.target.value)} value={application.association ? application.association : ''} />
      </div>
      <div className='simple-input long'>
        <label htmlFor="">Telefonnummer</label>
        <div className='input-shell'>
          <img src={phone} alt="Phone" />
          <input className='has-icon' placeholder='+46' type="text" name="user_phone" onChange={(e) => setApplicationData('phone', e.target.value)} value={application.phone ? application.phone : ''} />
        </div>
      </div>
      <div className='simple-input long'>
        <label htmlFor="">E-postadress</label>
        <div className='input-shell'>
          <img src={email} alt="Email" />
          <input className='has-icon' placeholder='namn@epost.com' type="text" name="user_email" onChange={(e) => setApplicationData('email', e.target.value)} value={application.email ? application.email : ''} />
        </div>
      </div>
      <div className='simple-input long'>
        <label htmlFor="">Meddelande</label>
        <textarea onChange={(e) => setApplicationData('message', e.target.value)} value={application.message ? application.message : ''} name="user_message" id="" cols="30" rows="10" placeholder='Skriv ditt meddelande...'></textarea>
      </div>
      {error && 
        <p className='error'>Fyll i alla fält innan du skickar.</p>
      }
      {applicationSent ?
        <p className='clash-font'>
          Tack för din ansökan, vi återkommer till dig med mer information!
        </p>
      :
        <input type="submit" value="SKICKA ANSÖKAN" />
      }
    </form>
  )
}
