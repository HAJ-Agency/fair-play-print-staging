import { useState } from 'react'
import { kebabCase } from 'lodash'

import Button from "./Button.jsx"
import Cookies from 'js-cookie'
import phone from '../img/phone-green.svg'
import email from '../img/email-green.svg'
import cross from '../img/cross.svg'
import ActionModal from "./ActionModal.jsx"

export default function CreateTeamForm({ setIsCreateFormOpen, associationName }) {
  const [isActionOpen, setIsActionOpen] = useState(false)
  const [customer, setCustomer] = useState({teamName: '', firstName: '', lastName:'', phone: '', email: ''})
  const [teamSlug, setTeamSlug] = useState('')
  const [error, setError] = useState(false)
  const [networkError, setNetworkError] = useState(false)
  const [verificationLink, setVerificationLink] = useState('')

  const createCustomerUrl = import.meta.env.VITE_CREATE_CUSTOMER
  const siteUrl = import.meta.env.VITE_SITE_URL

  const token = Cookies.get('_access_token')

  const customerSettings = (field, value) => {
    setCustomer({...customer, [field]: value})
    if(field === 'teamName') {
      slugify(value)
    }
  }

  const slugify = (value) => {
    const tempSlug = kebabCase(value)
    setTeamSlug(tempSlug)
  }

  const input = {
    input: {
      email: customer.email,
      phone: customer.phone,
      firstName: customer.firstName,
      lastName: customer.lastName,
      tags: [
        associationName,
        teamSlug
      ]
    },
    teamName: customer.teamName,
    teamSlug: teamSlug
  }

  const createNewTeam = async () => {
    await fetch(`${siteUrl}/${createCustomerUrl}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token
      },
      body: JSON.stringify(input) 
    })
    .then(response => {
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json(); 
    })
    .then(data => {
      setVerificationLink(data.generateURLMutation.customerGenerateAccountActivationUrl.accountActivationUrl)
    })
    .catch(error => {
      console.error(error);
      setNetworkError(true)
    });
  }

  const checkForm = () => {
    if(!customer.teamName || !customer.firstName || !customer.lastName || !customer.phone || !customer.email || !customer.email.includes('@')) {
      setIsActionOpen(false)
      setError(true)
    } else {
      setIsActionOpen(true)
      setError(false)
      setNetworkError(false)
    }
  }

  return (
    <div className="create-team-wrapper">
      <div className="create-team-backdrop">
        <div className="create-team-modal">
          <div className="close-button-wrapper">
            <button onClick={() => setIsCreateFormOpen(false)}>
              <img src={cross} alt="Close form" />
            </button>
          </div>
        <div className='simple-input long'>
        <label>Lagnamn <strong>*</strong></label>
        <input onChange={(e) => customerSettings('teamName', e.target.value)} type="text" />
      </div>
      <h3 className="clash-font">
        Kontaktperson
      </h3>
      <div className='inputs-wrapper'>
      <div className='simple-input'>
        <label>Förnamn <strong>*</strong></label>
        <input onChange={(e) => customerSettings('firstName', e.target.value)} type="text" />
      </div>
      <div className='simple-input'>
        <label>Efternamn <strong>*</strong></label>
        <input onChange={(e) => customerSettings('lastName', e.target.value)} type="text" />
      </div>
      </div>
      <div className='simple-input long'>
        <label>Telefonnummer <strong>*</strong></label>
        <div className='input-shell'>
          <img src={phone} alt="Phone" />
          <input onChange={(e) => customerSettings('phone', e.target.value)} className='has-icon' placeholder='+46' type="text" />
        </div>
      </div>
      <div className='simple-input long'>
        <label>E-postadress <strong>*</strong></label>
        <div className='input-shell'>
          <img src={email} alt="Email" />
          <input onChange={(e) => customerSettings('email', e.target.value)} className='has-icon' placeholder='namn@epost.com' type="text" />
        </div>
      </div>
      {error &&
        <div>
          <p className='error'>
            Du måste fylla i alla obligatoriska fälten för att skapa ett nytt lag. Se extra noga till så att du fyllt i rätt nummer och emailadress.
          </p>
        </div>
      }
      {networkError && 
        <div>
          <p className='error'>
            Någonting gick fel. Se till så att alla uppgifter stämmer samt att din mailadress och nummer inte finns registrerat hos oss sedan tidigare. Försök sedan igen. Funkar det ändå inte? Kontakta oss på <a href="mailto:info@fairplayprint.se">info@fairplayprint.se</a>.
          </p>
        </div>
      }
      <Button
        name={'SKAPA NYTT LAG'}
        bgColor={'#00B266'}
        classList={'set-max-width'}
        action={() => checkForm(true)}
      />
        </div>
      </div>
      {(!networkError && isActionOpen) && 
        <ActionModal 
          title={'När du klickat på skapa lag kommer du att behöva verifiera ditt nya konto och skapa ett lösenord'}
          actionButtonTitle={'Skapa lag'}
          setIsActionOpen={setIsActionOpen}
          actionMessage={'Snyggt! Nu behöver du bara verifiera ditt nya konto!'}
          action={createNewTeam}
          isModalCreateTeam={true}
          verificationLink={verificationLink}
          setIsCreateFormOpen={setIsCreateFormOpen}
        />
      }
    </div>
  )
}
