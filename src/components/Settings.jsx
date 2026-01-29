import { useCallback, useEffect } from 'react'
import { useDropzone } from 'react-dropzone'
import { useState } from 'react'

import Button from './Button.jsx'
import Cookies from 'js-cookie'
import email from '../img/email-green.svg'
import phone from '../img/phone-green.svg'
import cloud from '../img/cloud.svg'
import dragDrop from '../img/drag-n-drop.svg'
import CustomInput from './CustomInput.jsx'
import SellCounter from './SellCounter.jsx'
import ActionModal from '../components/ActionModal.jsx'

export default function Settings({ model, profilePic, customer, customerData, setPage, stats, setStats, amount, setAmount, isAdmin, tempPic, setTempPic }) {
  const [input, setInput] = useState({id: '', email: '', phone: ''})
  const [metaInput, setMetaInput] = useState({ownerId: '', name: '', description: '', picture: ''})
  const [isActionOpen, setIsActionOpen] = useState(false)
  const [customerOwnerId, setCustomerOwnerId] = useState(null)
  const [image, setImage] = useState(null)

  const updateCustomerUrl = import.meta.env.VITE_SETTINGS_UC_URL
  const updateCustomerMetaUrl = import.meta.env.VITE_SETTINGS_UM_URL
  const uploadProfilePic = import.meta.env.VITE_FILE_UPLOAD

  const token = Cookies.get('_access_token')

  const siteUrl = import.meta.env.VITE_SITE_URL

  const setCustomerMetaData = (field, value) => {
    setMetaInput({...metaInput, [field]: value})
  }
  
  const onDrop = useCallback(acceptedFiles => {
    setImage(acceptedFiles[0])
  }, [])

  const updateCustomer = async () => {
    await fetch(`${siteUrl}/${updateCustomerUrl}`, {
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
    })
    .catch(error => {
      console.error(error);
    });
  }

  const updateCustomerMetaFields = async () => {
    await fetch(`${siteUrl}/${updateCustomerMetaUrl}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token
      },
      body: JSON.stringify(metaInput) 
    })
    .then(response => {
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json(); 
    })
    .then(data => {
    })
    .catch(error => {
      console.error(error);
    });
  }

  const updateProfilePicture = async () => {
    const formData = new FormData()

    formData.append('image', image)
    formData.append('id', customerOwnerId)
    formData.append('imageType', 'profilePic')

    await fetch(`${siteUrl}/${uploadProfilePic}`, {
      method: 'POST',
      headers: {
        'Authorization': token
      },
      body: formData
    })
    .then(response => {
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json(); 
    })
    .then(data => {
      setTempPic(data.resourceUrl)
    })
    .catch(error => {
      console.error(error);
    });
  }

  useEffect(() => {
    if(!image) return
    updateProfilePicture()
  }, [image])

  const setCustomerUpdate = (field, value) => {
    setInput({...input, [field]: value})
  }

  useEffect(() => {
    if(!customer) return
    if(isAdmin) {
      setCustomerUpdate('id', customer?.adminInfo.customer.id)
      setCustomerMetaData('ownerId', customer?.adminInfo.customer.id)
      setCustomerOwnerId(customer?.adminInfo.customer.id)
    } else {
      setCustomerUpdate('id', customer?.data.customer.id)
      setCustomerMetaData('ownerId', customer?.data.customer.id)
      setCustomerOwnerId(customer?.data.customer.id)
    }
  }, [customer])

  const updateCustomerInformation = () => {
    updateCustomer()
    updateCustomerMetaFields()
  }

  const { getRootProps, getInputProps, isDragActive } = useDropzone({onDrop})

  return (
    <>
    <div className='settings-wrapper'>
      <div className='account-settings'>
        <div>
          <h3>
            Kontoinställningar
          </h3>
          <p>
            Dessa inställningar är privata och syns enbart för den inloggade administratören för detta konto.
          </p>
        </div>
        <Button
          name={'SPARA'}
          bgColor={'#00B266'}
          action={() => setIsActionOpen(true)}
        />
      </div>
        <div className='contact-settings'>
          <h4>
            Administratörens kontaktuppgifter
          </h4>
          <div className='form'>
            <CustomInput action={setCustomerUpdate} fieldValue={'email'} icon={email} hasBorder={true} borderColor={'#D0D5DD'} placeholder={isAdmin ? customer?.adminInfo.customer.email : customer.data.customer.email} />
            <CustomInput action={setCustomerUpdate} fieldValue={'phone'} icon={phone} hasBorder={true} borderColor={'#D0D5DD'} placeholder={isAdmin ? customer?.adminInfo.customer.phone : customer.data.customer.phone} />
          </div>
        </div>
        <div className='account-settings'>
        <div>
          <h3>
            Profilinställningar
          </h3>
          <p>
            Detta innehåll visas för alla som besöker er webbshop
          </p>
        </div>
        <Button
          name={'SPARA'}
          bgColor={'#00B266'}
          action={() => setIsActionOpen(true)}
        />
      </div>
      <div className='club-name'>
        <div className='text-wrapper'>
          <h4>
            Föreningens namn
          </h4>
        </div>
        <input placeholder={isAdmin ? customer.adminInfo.customer.metafields.edges.filter((edge) => edge.node.key === 'teamName')[0].node.value : customerData.adminInfo.customer.metafields.edges.filter((edge) => edge.node.key === 'teamName')[0].node.value} onChange={(e) => setCustomerMetaData('name', e.target.value)} type="text" />
      </div>
      <div className='image-upload-wrapper'>
        <div className='text-wrapper'>
          <h4>
            En profilbild
          </h4>
          <p>
            Till exempel föreningens emblem
          </p>
        </div>
        <div className='image-uploader'>
          <img className='profile-pic' src={tempPic ? tempPic : profilePic} alt="Profile picture" />
          <div className='drop-area' {...getRootProps()}>
            <input {...getInputProps()} />
            {
              isDragActive ? 
              <p>
                Släpp bilden här...
              </p> 
              :
              <div className='click-area'>
                <img src={cloud} alt="Cloud" />
                <div className='click-area-text'>
                  <div className='diff-text-wrapper'>
                    <p className='green'>
                      Klicka här för att ladda upp
                    </p>
                    <p className='grey'>
                      eller dra och släpp
                    </p>  
                  </div>
                  <img src={dragDrop} alt="Drag n drop" />
                </div>
              </div>
            }
          </div>
        </div>
      </div>
        <div className='description-settings'>
          <div className='text-wrapper'>
            <h4>
              Beskrivning
            </h4>
            <p>
              Skriv en kort beskrivning om er förening, vad ni planerar göra med er förtjänst eller annan information som kan tänkas vara viktig
            </p>
          </div>
          <textarea placeholder={isAdmin ? customer?.adminInfo.customer.metafields.edges.filter((edge) => edge?.node.key === 'description')[0]?.node.value : customerData.adminInfo.customer.metafields.edges.filter((edge) => edge?.node.key === 'description')[0]?.node.value} onChange={(e) => setCustomerMetaData('description', e.target.value)} name="" id="" cols="30" rows="10" />
        </div>
        {!isAdmin &&
      <>  
        <div className='account-settings'>
          <div>
            <h3>
              Säljmål
            </h3>
            <p>
              Sätt upp säljmål och räkna ut hur mycket ni behöver sälja för att nå målet
            </p>
          </div>
        </div>
        <SellCounter 
          model={model}
          customer={customer}
          customerData={customerData}
          setPage={setPage}
          stats={stats}
          setStats={setStats}
          amount={amount}
          setAmount={setAmount}
          isAdmin={isAdmin}
        />
      </>
        }
    </div>
    {isActionOpen &&
      <ActionModal
        title={'Vill du spara dina ändringar?'}
        actionButtonTitle={'Spara'}
        setIsActionOpen={setIsActionOpen}
        actionMessage={'Dina ändringar har sparats!'}
        action={updateCustomerInformation}
      />
    }
    </>
  )
}
