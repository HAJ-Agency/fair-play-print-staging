import { useState, useEffect } from 'react'
import { kebabCase } from 'lodash'

import Button from "./Button.jsx"
import cross from '../img/cross.svg'
import ActionModal from "./ActionModal.jsx"
import Cookies from 'js-cookie'

export default function CreateSellerForm({ setIsCreateFormOpen, fullTeamSlug, id, setMembers, setMemberLinks }) {
  const [isActionOpen, setIsActionOpen] = useState(false)
  const [customer, setCustomer] = useState({ ownerId: id, firstName: '', lastName: '', slug: '' })
  const [teamSlug, setTeamSlug] = useState('')
  const [error, setError] = useState(false)

  const createSellerUrl = import.meta.env.VITE_SETTINGS_UM_URL
  const siteUrl = import.meta.env.VITE_SITE_URL

  const token = Cookies.get('_access_token')

  const customerSettings = (field, value) => {
    setCustomer({...customer, [field]: value})
  }

  const slugify = () => {
    const stringToSlugify = `${customer.firstName} ${customer.lastName}`
    const tempSlug = kebabCase(stringToSlugify)
    const finalSlug = `${fullTeamSlug}/${tempSlug}`
    setTeamSlug(finalSlug)
  }

  const input = {
      member: `${customer.firstName} ${customer.lastName}`,
      link: teamSlug,
      ownerId: customer.ownerId
  }

useEffect(() => {
  slugify()
}, [customer])

  const createNewSeller = async () => {
    await fetch(`${siteUrl}/${createSellerUrl}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token
      },
      body: JSON.stringify(input) 
    })
    .then(response => {
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
      return response.json()
    })
    .then(data => {
      const tempMembers = data.updatedMeta.metafieldsSet.metafields[1].value
      const parsedMembers = JSON.parse(tempMembers)
      const tempMemberLinks = data.updatedMeta.metafieldsSet.metafields[0].value
      const parsedMemberLinks = JSON.parse(tempMemberLinks)
      setMembers(parsedMembers)
      setMemberLinks(parsedMemberLinks)
    })
    .catch(error => {
      console.error(error)
    })
  }

  const checkForm = () => {
    if(!customer.firstName || !customer.lastName) {
      setIsActionOpen(false)
      setError(true)
    } else {
      setIsActionOpen(true)
      setError(false)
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
      <h3 className="clash-font">
       Ny säljare
      </h3>
      <p>
        Lägg till en ny säljare genom att fylla i formuläret.
      </p>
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
      {error &&
        <div>
          <p className='error'>
            Fyll i både för- och efternamn!
          </p>
        </div>
      }
      <Button
        name={'LÄGG TILL SÄLJARE'}
        bgColor={'#00B266'}
        classList={'set-max-width'}
        action={() => checkForm(true)}
      />
        </div>
      </div>
      {isActionOpen &&
        <ActionModal 
          title={'Vill du lägga till medlemmen?'}
          actionButtonTitle={'Lägg till'}
          setIsActionOpen={setIsActionOpen}
          actionMessage={'Din nya lagkamrat är tillagd.'}
          action={createNewSeller}
          isModalCreateSeller={true}
          setIsCreateFormOpen={setIsCreateFormOpen}
        />
      }
    </div>
  )
}
