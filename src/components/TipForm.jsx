import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'

export default function TipForm({ isTipFormOpen }) {
  const [application, setApplication] = useState({associationName: '', district: '', name: '', phone: '', email: ''})
  const [error, setError] = useState(false)
  const [applicationSent, setApplicationSent] = useState(false)

  const emailService = import.meta.env.VITE_EMAIL_SERVICE
  const tipFormTemplate = import.meta.env.VITE_TIP_FORM_TEMPLATE
  const publicEmailKey = import.meta.env.VITE_EMAIL_PUBLIC_KEY

  const form = useRef()

  const setApplicationData = (field, value) => {
    setApplication({...application, [field]: value})
   }

   const sendApplication = (e) => {
    e.preventDefault();

    if (application.district.length && application.associationName.length) {
      setError(false)
      emailjs
      .sendForm(emailService, tipFormTemplate, form.current, {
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
    <form ref={form} className={isTipFormOpen ? "tip-form-wrapper open" : "tip-form-wrapper"} onSubmit={sendApplication}>
      <div className='inputs-wrapper'>
        <div className='simple-input'>
          <label>Lagnamn <strong>*</strong></label>
          <input onChange={(e) => setApplicationData('associationName', e.target.value)} type="text" name="user_association" value={application.associationName ? application.associationName : ''} />
        </div>
        <div className='simple-input'>
          <label>Ort <strong>*</strong></label>
          <input onChange={(e) => setApplicationData('district', e.target.value)} type="text" name="user_district" value={application.district ? application.district : ''} />
        </div>
      </div>
      <h3>
        FRIVILLIGA UPPGIFTER
      </h3>
        <div className='simple-input long'>
          <label>Namn kontaktperson</label>
          <input onChange={(e) => setApplicationData('name', e.target.value)} type="text" name="user_name" value={application.name ? application.name : ''} />
        </div>
        <div className='inputs-wrapper bottom'>
        <div className='simple-input'>
          <label>Telefonnummer</label>
          <input onChange={(e) => setApplicationData('phone', e.target.value)} type="text" name="user_phone" value={application.phone ? application.phone : ''} />
        </div>
        <div className='simple-input'>
          <label>E-postadress</label>
          <input onChange={(e) => setApplicationData('email', e.target.value)} type="text" name='user_email' value={application.email ? application.email : ''} />
        </div>
      </div>
      {error && 
        <p className='error'>Fyll i alla fält markerade med *</p>
      }
      {applicationSent ?
        <p className='clash-font application-sent'>
          Tack för tipset, vi kontaktar din förening!
        </p>
      :
        <input className='submit-form-btn' type="submit" value="SKICKA FÖRSLAG" />
      }
    </form>
  )
}
