import { useState, useRef } from 'react'

import emailjs from '@emailjs/browser'


export default function ContactForm() {
  const [email, setEmail] = useState({name: '', email: '', message: ''})
  const [checked, setChecked] = useState(false)
  const [error, setError] = useState(false)
  const [emailSent, setEmailSent] = useState(false)

  const emailService = import.meta.env.VITE_EMAIL_SERVICE
  const contactFormTemplate = import.meta.env.VITE_CONTACT_FORM_TEMPLATE
  const publicEmailKey = import.meta.env.VITE_EMAIL_PUBLIC_KEY

  const form = useRef()

  const setMessage = (field, value) => {
   setEmail({...email, [field]: value})
  }

  const sendEmail = (e) => {
    e.preventDefault();
 
    if (checked && email.email !== '' && email.email.includes('@') && email.message !== '') {
      setError(false)
      emailjs
      .sendForm(emailService, contactFormTemplate, form.current, {
        publicKey: publicEmailKey,
      })
      .then(
        () => {
          const clearedEmail = Object.keys(email).map(key => [key, ''])
          setEmail(clearedEmail)
          setChecked(false)
          setEmailSent(true)
        },
        (error) => {
          console.log('FAILED...', error.text);
        },
      );
    } else {
      setError(true)
    }
  };

  return (
    <form ref={form} onSubmit={sendEmail} className="contact-form-wrapper">
      <label htmlFor="user_name">
        Namn
      </label>
      <input onChange={(e) => setMessage('name', e.target.value)} name="user_name" type="text" value={email.name ? email.name : ''} />
      <label htmlFor="user_email">
        E-post
      </label>
      <input onChange={(e) => setMessage('email', e.target.value)} name="user_email" type="text" value={email.email ? email.email : ''} />
      <label htmlFor="message">
        Meddelande
      </label>
      <textarea onChange={(e) => setMessage('message', e.target.value)} name="message" id="" cols="30" rows="10" placeholder='Skriv ditt meddelande...' value={email.message ? email.message : ''} />
      <div className='checkbox-wrapper'>
        <input onChange={() => setChecked(!checked)} checked={checked} type="checkbox" />
        <p>
          Jag accepterar <a href={`${window.location.origin}/terms`} target='_blank' rel="noreferrer">villkoren</a>
        </p>
      </div>
      {error && 
        <p className='error'>Fyll i rätt information och acceptera villkoren</p>
      }
      {emailSent ? 
        <p className='clash-font'>
          Tack för ditt meddelande, vi återkommer med ett svar så fort vi kan!
        </p>
        :
        <input type="submit" value="SKICKA MEDDELANDE" />
      }
    </form>
  )
}
