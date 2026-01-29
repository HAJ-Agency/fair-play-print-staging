import { useEffect, useState, useCallback} from 'react'
import { useDropzone } from 'react-dropzone'
import { scrollToTop, storeFront } from "../helpers/functions.jsx"
import { colors } from "../helpers/constants.jsx"
import { holidayKitAdvertisementQuery } from '../helpers/queries.jsx'
import { PuffLoader } from 'react-spinners'

import CatchNotLoggedIn from '../components/CatchNotLoggedIn.jsx'
import AdminSwitcher from "../components/AdminSwitcher.jsx"
import SellGoals from "../components/SellGoals.jsx"
import johnDoe from "../img/user.png"
import cloud from '../img/cloud.svg'
import dragDrop from '../img/drag-n-drop.svg'
import Button from '../components/Button.jsx'
import copy from '../img/green-copy.svg'
import mail from '../img/green-email.svg'
import Settings from '../components/Settings.jsx'
import Sellers from '../components/Sellers.jsx'
import Cookies from 'js-cookie'

export default function AdminPage({ setOpenLogin }) {
  const [profilePic, setProfilePic] = useState('')
  const [teamName, setTeamName] = useState('')
  const [email, setEmail] = useState('')
  const [copied, setCopied] = useState(false)
  const [customer, setCustomer] = useState(null)
  const [description, setDescription] = useState('')
  const [id, setId] = useState(null)
  const [customerData, setCustomerData] = useState(null)
  const [page, setPage] = useState('home')
  const [model, setModel] = useState(null)
  const [stats, setStats] = useState({ goal: 0, sold: 0 })
  const [slug, setSlug] = useState(null)
  const [amount, setAmount] = useState(0)
  const [members, setMembers] = useState(null)
  const [memberLinks, setMemberLinks] = useState(null)
  const [fullTeamSlug, setFullTeamSlug] = useState(null)
  const [image, setImage] = useState(null)
  const [tempPic, setTempPic] = useState(null)
  const [holidayKitAd, setHolidayKitAd] = useState(null)
  const [customerBgImage, setCustomerBgImage] = useState(null)
  const [customerOwnerId, setCustomerOwnerId] = useState(null)

  const adminUrl = import.meta.env.VITE_ADMIN_URL
  const siteUrl = import.meta.env.VITE_SITE_URL
  const uploadProfilePic = import.meta.env.VITE_FILE_UPLOAD

  const token = Cookies.get('_access_token')

  const getCustomerQuery = `query {
    customer(customerAccessToken: "${token}") {
      email
      firstName
      lastName
      phone
      id
    }
  }`
  const onDrop = useCallback(acceptedFiles => {
    setImage(acceptedFiles[0])
  }, [])

  const getHolidayKitAd = async () => {
    const data = await storeFront(holidayKitAdvertisementQuery)
    if(!data) return
    setHolidayKitAd(data.data.metaobjects.edges)
  }

  useEffect(() => {
    getHolidayKitAd()
  }, [])

  useEffect(() => {
    if(customerData) {
      scrollToTop(500)
    }
  }, [page])

  const copyPublicTeamPageToClip = () => {
    navigator.clipboard.writeText(`${location.origin}/team/${slug}`);
    setCopied(true)
    setTimeout(() => {
      setCopied(false)
    }, 1000);
  }

  useEffect(() => {
    const tempSlug = `${location.origin}/support/${slug}`
    setFullTeamSlug(tempSlug)
  }, [slug])

  const getCustomer = async () => {
    const data = await storeFront(getCustomerQuery)
    if(!data.data.customer) return
      setCustomer(data)
      setId(data.data.customer.id)
  }

  useEffect(() => {
    getCustomer()
  }, [])

  useEffect(() => {
    if(!id) return
    getTeam()
  }, [id])

  const getTeam = async () => {

    if(!id) return

    await fetch(`${siteUrl}/${adminUrl}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ id }) 
    })
    .then(response => {
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json(); 
    })
    .then(data => {
      setCustomerData(data)
    })
    .catch(error => {
      console.error(error);
    });
  }


  useEffect(() => {
    if(!customerData) return
    const tempOwnerId = customerData.adminInfo.customer.id
    setCustomerOwnerId(tempOwnerId)
    const tempBgImage = customerData?.customerBgImage?.customer.metafield?.reference.image?.originalSrc
    setCustomerBgImage(tempBgImage)
    const tempGoal = customerData?.adminInfo.customer.metafields.edges.filter((curr) => curr.node.key === 'sellGoal')
    setStats({...stats, goal: tempGoal[0]?.node.value})
    const tempName = customerData?.adminInfo.customer.metafields.edges.filter((curr) => curr.node.key === 'teamName')
    setTeamName(tempName[0]?.node.value)
    const tempEmail = customerData?.adminInfo.customer.email
    setEmail(tempEmail)
    const tempDesc = customerData?.adminInfo.customer.metafields.edges.filter((curr) => curr.node.key === 'description')
    setDescription(tempDesc[0]?.node.value)
    const tempModel = customerData?.adminInfo.customer.metafields.edges.filter((curr) => curr.node.key === 'salesModel')
    setModel(tempModel)
    const tempPic = customerData?.customerImage.customer.metafield?.reference.image?.originalSrc ? customerData?.customerImage.customer.metafield?.reference.image?.originalSrc : johnDoe
    setProfilePic(tempPic)
    const tempSlug = customerData?.adminInfo.customer.metafields.edges.filter((curr) => curr.node.key === 'slug')
    setSlug(tempSlug[0]?.node.value)
    const tempMembers = customerData.adminInfo.customer.metafields.edges.filter((curr) => curr.node.key === 'members')
    if(tempMembers.length) {
      const parsedMembers = JSON.parse(tempMembers[0]?.node.value)
      setMembers(parsedMembers)
    }
    const tempMemberLinks = customerData.adminInfo.customer.metafields.edges.filter((curr) => curr.node.key === 'memberLinks')
    if(tempMemberLinks.length) {
      const parsedMemberLinks = JSON.parse(tempMemberLinks[0]?.node.value)
      setMemberLinks(parsedMemberLinks)
    }
  }, [customerData])

  const updateBackgroundImage = async () => {
    const formData = new FormData()

    formData.append('image', image)
    formData.append('id', customerOwnerId)
    formData.append('imageType', 'backgroundImage')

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
      setCustomerBgImage(data.resourceUrl)
    })
    .catch(error => {
      console.error(error);
    });
  }

  useEffect(() => {
    if(!image) return
    updateBackgroundImage()
  }, [image])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({onDrop})

  return (
    <div className="admin-page">
      {customerData ? 
    <>  
      <div className='max-width-block'>
        <div className='profile-block-wrapper'>
          <div className='green-block' style={{ backgroundImage: `url(${customerBgImage ? customerBgImage : ''})` }}>
          <div className='upload-image-wrapper'>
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
                      <p>
                        Ladda upp
                      </p>
                    </div>
                  </div>
                </div>
              }
            </div>
          </div>
          </div>
          <div className='profile-block'>
            <div className='info-and-img'>
              {customerData ? 
                <img className='profile-pic' src={tempPic ? tempPic : profilePic} alt="Profile picture" /> 
                :
                <div className='loader-wrapper'>
                  <PuffLoader
                    size={100}
                    color={'#274F3E'}
                  />
                </div>
              }
              <div className='profile-info'>
                <h3 className='clash-font'>
                  {teamName ? teamName : 'Mitt lag'}
                </h3>
                <p className='admin'>
                  Administratör:
                </p>
                <p>
                  {email}
                </p>
              </div>
            </div>
            <div className='copy-and-email'>
              <p>
                Dela länk till föreningens webbshop
              </p>
              <div className='button-wrapper'>
                <Button
                  name={copied ? 'KOPIERAD!' : 'KOPIERA LÄNK'}
                  color={colors.dark_green}
                  hasBorder={true}
                  borderColor={colors.dark_green}
                  icon={copy}
                  action={copyPublicTeamPageToClip}
                />
                <a className='mail-link-button has-border' href={`mailto:?subject=Stöd ${teamName ? teamName : 'ditt lag'} när du handlar!&body=Här är länken till våra produkter på Fair Play Print: ${location.origin}/team/${slug}`}>
                  <img src={mail} alt="Email" />
                  MAILA LÄNK
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className='max-width-block'>
        <AdminSwitcher 
          page={page} 
          setPage={setPage} 
        />
      </div>
      {page === 'sellers' &&
        <Sellers
          members={members}
          memberLinks={memberLinks}
          fullTeamSlug={fullTeamSlug}
          id={id}
          setMembers={setMembers}
          setMemberLinks={setMemberLinks}
        />
      }
      {page === 'statistics' && 
        <div className="max-width-block">
          <SellGoals 
            customerData={customerData}
            setPage={setPage}
            stats={stats}
            setStats={setStats}
            tag={slug}
            amount={amount}
            setAmount={setAmount}
            model={model}
          />
        </div>
      }
      {page === 'home' &&
        <div className='max-width-block'>
          <div className='qr-sell-goals-block'>
          <div className='information-block'>
            <h3 className='clash-font'>
              Om {teamName ? teamName : 'Laget'}
            </h3>
            <p>
              {description ? description : 'Laget har inte angett någon beskrivning'}
            </p>
          </div>
           {/* This ad below is going to be used in the future, do not delete! */}
          {/* <div className='holiday-ad'>
            <div className="info">
              <h3 className='clash-font'>
                {holidayKitAd && holidayKitAd[0].node.fields.filter((field) => field.key === 'rubrik')[0].value}
              </h3>
              <p>
                {holidayKitAd && holidayKitAd[0].node.fields.filter((field) => field.key === 'beskrivning')[0].value}
              </p>
              <div className="button-wrapper">
                <Button
                  name={'ANMÄL INTRESSE'}
                  bgColor={colors.light_green}
                  link={'/kit/submit'}
                />
                <Button
                  name={'LÄS MER'}
                  hasBorder={true}
                  borderColor={colors.dark_green}
                  color={colors.dark_green}
                  link={'/kit/read'}
                />
              </div>
            </div>
            <img src={holidayKitAd && holidayKitAd[0].node.fields.filter((field) => field.key === 'bild')[0].reference.image.url} alt="Holiday kit" />
          </div> */}
          </div>
        </div>
      }
      {page === 'settings' && 
        <div className='max-width-block'>
          <Settings 
            model={model}
            profilePic={profilePic}
            customer={customer}
            customerData={customerData}
            setPage={setPage}
            stats={stats}
            setStats={setStats}
            amount={amount}
            setAmount={setAmount}
            image={image}
            setImage={setImage}
            tempPic={tempPic}
            setTempPic={setTempPic}
          />
        </div>
      }
      </>
      :
      <CatchNotLoggedIn setOpenLogin={setOpenLogin} />
    }
    </div>
  )
}
