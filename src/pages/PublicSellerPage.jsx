import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

import TeamTable from '../components/TeamTable.jsx'
import ifkGbg from '../img/ifk-kvadrat.jpg'

export default function PublicSellerPage() {
  const [customer, setCustomer] = useState(null)
  const [profilePic, setProfilePic] = useState('')
  const [teamName, setTeamName] = useState('')
  const [email, setEmail] = useState('')
  const [members, setMembers] = useState(null)
  const [memberLinks, setMemberLinks] = useState(null)
  const [newMembers, setNewMembers] = useState([])

  const customerUrl = import.meta.env.VITE_CUSTOMER_URL
  const siteUrl = import.meta.env.VITE_SITE_URL
  
  const { teamParam } = useParams()

  const tag = { tag: teamParam }

  const getTeam = async () => {
    if(!tag) return

    await fetch(`${siteUrl}/${customerUrl}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(tag) 
    })
    .then(response => {
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
      return response.json()
    })
    .then(data => {
      setCustomer(data)
    })
    .catch(error => {
      console.error(error)
    });
  }

  useEffect(() => {
    getTeam()
  }, [teamParam])

  useEffect(() => {
    const combinedMembers = members?.map((member, index) => ({
      name: member,
      link: memberLinks[index],
      orders: 1043
    }));

    setNewMembers(combinedMembers)
 }, [members, memberLinks])

  useEffect(() => {
    if(!customer) return
    const tempName = customer?.customerMetafields.filter((curr) => curr.key === 'teamName')
    setTeamName(tempName[0]?.value)
    const tempEmail = customer?.filteredCustomers[0]?.email
    setEmail(tempEmail)
    const tempPic = customer?.customerImage.customer?.metafield?.reference.image.originalSrc
    setProfilePic(tempPic)
    const tempMembers = customer.customerMetafields.filter((curr) => curr.key === 'members')
    if(tempMembers.length) {
      const parsedMembers = JSON.parse(tempMembers[0]?.value)
      setMembers(parsedMembers)
    } 
    const tempMemberLinks = customer.customerMetafields.filter((curr) => curr.key === 'memberLinks')
    if(tempMemberLinks.length) {
      const parsedMemberLinks = JSON.parse(tempMemberLinks[0]?.value)
      setMemberLinks(parsedMemberLinks)
    }

  }, [customer])

  return (
    <div className='public-seller-page'>
      <div className='max-width-block'>
        <div className='profile-block-wrapper'>
          <div className='green-block' />
          <div className='profile-block'>
            <div className='info-and-img'>
              <img className='profile-pic' src={profilePic ? profilePic : ifkGbg} alt="Profile picture" />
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
          </div>
        </div>
      </div>
      <div className='max-width-block'>
        <TeamTable
          title={'Säljare'}
          description={'Här är lagets alla säljare!'}
          heads={['Namn', 'Personlig länk']}
          members={newMembers}
          isPublic={true}
        />
      </div>
    </div>
  )
}
