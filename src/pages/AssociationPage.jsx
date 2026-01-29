import { useState, useEffect, useCallback} from 'react'
import { useDropzone } from 'react-dropzone'
import { PulseLoader } from 'react-spinners'

import TeamTable from "../components/TeamTable.jsx"
import Sellers from "../components/Sellers.jsx"
import StyleSettings from "../components/StyleSettings.jsx"
import Cookies from 'js-cookie'
import userImg from '../img/user.png'
import plus from '../img/plus-sign.svg'
import cloud from '../img/cloud.svg'
import settingsWheel from '../img/settings-wheel.svg'
import CatchNotLoggedIn from "../components/CatchNotLoggedIn.jsx"
import AdminSwitcher from "../components/AdminSwitcher.jsx"
import Settings from '../components/Settings.jsx'
import ActionModal from '../components/ActionModal.jsx'
import Button from '../components/Button.jsx'
import CreateTeamForm from '../components/CreateTeamForm.jsx'

export default function AssociationPage({ setOpenLogin }) {
  const [teams, setTeams] = useState(null)
  const [customer, setCustomer] = useState(null)
  const [teamName, setTeamName] = useState('')
  const [email, setEmail] = useState('')
  const [profilePic, setProfilePic] = useState('')
  const [page, setPage] = useState('home')
  const [isActionOpen, setIsActionOpen] = useState(false)
  const [isCreateFormOpen, setIsCreateFormOpen] = useState(false)
  const [image, setImage] = useState(null)
  const [tempPic, setTempPic] = useState(null)
  const [associationSlug, setAssociationSlug] = useState(null)
  const [isAssociation, setIsAssociation] = useState(false)
  const [backgroundImage, setBackgroundImage] = useState(null)
  const [customerOwnerId, setCustomerOwnerId] = useState(null)
  const [backgroundPos, setBackgroundPos] = useState(null)
  const [fullTeamSlug, setFullTeamSlug] = useState(null)
  const [members, setMembers] = useState(null)
  const [memberLinks, setMemberLinks] = useState(null)

  const tag = Cookies.get('_association_tag')
  const id = Cookies.get('_fairplay_customer_id')

  const adminUrl = import.meta.env.VITE_ADMIN_URL
  const associatedUrl = import.meta.env.VITE_ASSOCIATED_URL
  const uploadProfilePic = import.meta.env.VITE_FILE_UPLOAD

  const token = Cookies.get('_access_token')

  const siteUrl = import.meta.env.VITE_SITE_URL

  const onDrop = useCallback(acceptedFiles => {
    setImage(acceptedFiles[0])
  }, [])


  const checkIsAssociation = (tags) => {
    if(tags.includes('association')) {
      setIsAssociation(true)
    } else {
      setIsAssociation(false)
    }
  }

  const getCustomer = async () => {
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
      setCustomer(data)
      const tempTags = data.adminInfo.customer.tags
      if (!tempTags) return
      checkIsAssociation(tempTags)
    })
    .catch(error => {
      console.error(error);
    });
  }

  const getAssociatedTeams = async () => {
    if(!tag) return

    await fetch(`${siteUrl}/${associatedUrl}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ tag }) 
    })
    .then(response => {
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json(); 
    })
    .then(data => {
      setTeams(data)
    })
    .catch(error => {
      console.error(error);
    });
  }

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
      setBackgroundImage(data.resourceUrl)
    })
    .catch(error => {
      console.error(error);
    });
  }

  useEffect(() => {
    getAssociatedTeams()
  }, [tag])

  useEffect(() => {
    getCustomer()
  }, [id])

  useEffect(() => {
    if(!image) return
    updateBackgroundImage()
  }, [image])

  useEffect(() => {
    const tempSlug = `${location.origin}/support/${associationSlug}`
    setFullTeamSlug(tempSlug)
  }, [associationSlug])

  useEffect(() => {
    if(!customer) return
    const tempStyleSettings = customer.adminInfo.customer.metafields.edges.filter((curr) => curr.node.key === 'customer_style_settings')
    if(tempStyleSettings) {
      const theSetting = tempStyleSettings[0]?.node.value
      if(theSetting) {
        const parsedSetting = JSON.parse(theSetting)       
        if(parsedSetting) {
          setBackgroundPos(parsedSetting.backgroundPosition)
        }
      }
    }
    const tempCustomerOwnerId = customer?.adminInfo.customer.id
    setCustomerOwnerId(tempCustomerOwnerId)
    const tempName = customer?.adminInfo.customer.metafields.edges.filter((curr) => curr.node.key === 'teamName')
    setTeamName(tempName[0]?.node.value)
    const tempEmail = customer?.adminInfo.customer.email
    setEmail(tempEmail)
    const tempPic = customer?.customerImage?.customer?.metafield?.reference?.image.originalSrc
    setProfilePic(tempPic)
    const tempSlug = customer?.adminInfo.customer.metafields.edges.filter((edge) => edge.node.key === 'slug')[0].node.value
    setAssociationSlug(tempSlug)
    const tempBgImage = customer.customerBgImage.customer.metafield.reference.image.originalSrc
    setBackgroundImage(tempBgImage)
    const tempMembers = customer.adminInfo.customer.metafields.edges.filter((curr) => curr.node.key === 'members')
    if(tempMembers.length) {
      const parsedMembers = JSON.parse(tempMembers[0]?.node.value)
      setMembers(parsedMembers)
    }
    const tempMemberLinks = customer.adminInfo.customer.metafields.edges.filter((curr) => curr.node.key === 'memberLinks')
    if(tempMemberLinks.length) {
      const parsedMemberLinks = JSON.parse(tempMemberLinks[0]?.node.value)
      setMemberLinks(parsedMemberLinks)
    }

  }, [customer])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({onDrop})

  return (
    <div className="association-page">
      {id && tag ? 
      <>
        <div className='max-width-block'>
          <div className='profile-block-wrapper'>
            <div className='green-block' style={{ backgroundImage: `url(${backgroundImage ? backgroundImage : ''})`, backgroundPosition: backgroundPos && backgroundPos }}>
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
           <StyleSettings ownerId={customerOwnerId} setBackgroundPos={setBackgroundPos} />
          </div>
            <div className='profile-block'>
              <div className='info-and-img'>
                <img className='profile-pic' src={profilePic ? profilePic : userImg} alt="Profile picture" />
                <div className='profile-info'>
                  {teamName ? 
                    <h3 className='clash-font'>
                      {teamName}
                    </h3>
                  : 
                  <div className='spacer'>
                    <PulseLoader color='#274F3E' size={15} />
                  </div>
                  }
                  <p className='admin'>
                    Administratör:
                  </p>
                  {email ?
                    <p>
                      {email}
                    </p>
                    :
                    <div className='spacer'>
                      <PulseLoader color='#274F3E' size={10} />
                    </div>
                  }
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className='max-width-block'>
          <AdminSwitcher
            isAssociation={true}
            page={page}
            setPage={setPage}
          />
        </div>
        {page === 'sellers' && 
          <Sellers
            id={customerOwnerId}
            fullTeamSlug={fullTeamSlug}
            members={members}
            setMembers={setMembers}
            memberLinks={memberLinks}
            setMemberLinks={setMemberLinks}
          /> 
        }
        {page === 'home' && 
          <>
            <div className="max-width-block">
              <TeamTable 
                title={'Lag'}
                description={'Detta är föreningens alla lag.'}
                heads={['Lagnamn', 'Försäljning totalt per lag', 'Statistik lag']}
                data={teams}
                setIsActionOpen={setIsActionOpen}
                associationSlug={associationSlug}
                isAssociation={isAssociation}
              />
            </div>
            <div className='max-width-block'>
              <div className='button-wrapper'>
                <Button
                  name={'LÄGG TILL NYTT LAG'}
                  icon={plus}
                  color={'#274F3E'}
                  hasBorder={true}
                  borderColor={'#274F3E'}
                  action={() => setIsCreateFormOpen(true)}
                />
              </div>
            </div>
          </>
        }
        {page === 'settings' && 
          <div className='max-width-block'>
            <Settings
              profilePic={profilePic ? profilePic : userImg}
              customer={customer}
              tempPic={tempPic}
              setTempPic={setTempPic}
              setImage={setImage}
              image={image}
              isAdmin={true}
            />
          </div>
        } 
        </>
        :
        <p>
          <CatchNotLoggedIn setOpenLogin={setOpenLogin} />
        </p>
      }
      {isActionOpen &&
        <ActionModal 
          title={'För att ta bort ett lag behöver du kontakta oss.'}
          actionButtonTitle={'Kontakta oss'}
          setIsActionOpen={setIsActionOpen}
          actionMessage={'Laget är nu borttaget'}
          contactLink={'/contact'}
        />
      }
      {isCreateFormOpen && 
        <CreateTeamForm 
          setIsCreateFormOpen={setIsCreateFormOpen}
          associationName={teamName}
        />
      }
    </div>
  )
}
