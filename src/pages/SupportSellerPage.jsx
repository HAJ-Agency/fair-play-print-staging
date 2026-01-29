import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

import logo from '../img/fairplay-logo.svg'
import Cookies from 'js-cookie'
import Button from '../components/Button.jsx'

export default function SupportSellerPage() {
  const [teamLink, setTeamLink] = useState('')
  const [teamInfo, setTeamInfo] = useState(null)
  const [teamName, setTeamName] = useState(null)
  const [sellerName, setSellerName] = useState(null)

  const { seller, team } = useParams()

  const url = import.meta.env.VITE_CUSTOMER_URL
  const siteUrl = import.meta.env.VITE_SITE_URL

  const setSellerCookie = () => {
    Cookies.set('_fairplay_seller', seller)
  }

  const setTeamCookie = () => {
    Cookies.set('_fairplay_support_team', team)
  }

  const setTeamNameCookie = (name) => {
    Cookies.set('_fairplay_support_team_name', name)
  }

  const setSellerNameCookie = (name) => {
    Cookies.set('_fairplay_support_seller_name', name)
  }

  const createTeamLink = () => {
    const tempLink = `${location.origin}/team/${team}`
    setTeamLink(tempLink)
  }

  const normalizeString = (str) => {
    return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  const getSellerAndTeamName = () => {
    const tempName = teamInfo?.customerMetafields.filter((curr) => curr.key === 'teamName')
    setTeamName(tempName[0]?.value)
    const tempMembers = teamInfo?.customerMetafields.filter((curr) => curr.key === 'members')
    if (tempMembers.length) {
      const parsedMembers = JSON.parse(tempMembers[0]?.value)
      const supportedMemberTitle = slugToTitle(seller)

      const normalizedSupportedMemberTitle = normalizeString(supportedMemberTitle)
      
      const correctSellerName = parsedMembers?.filter(name => 
        normalizeString(name) === normalizedSupportedMemberTitle
      )
      setSellerName(correctSellerName)
    }
  }


  const getTeamInformation = async (tag) => {
    await fetch(`${siteUrl}/${url}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({tag}) 
    })
    .then(response => {
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json(); 
    })
    .then(data => {
      setTeamInfo(data)
    })
    .catch(error => {
      console.error(error)
    });
  }

  const slugToTitle = (slug) => {
    const words = slug.split('-')
  
    const title = words.map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')

    return title
  }

  useEffect(() => {
    if(!team) return
    getTeamInformation(team)
  }, [team])

  useEffect(() => {
    if(!teamInfo) return
    getSellerAndTeamName()
  }, [teamInfo])

  useEffect(() => {
    if(!seller) return
    setSellerCookie()
  }, [seller])

  useEffect(() => {
    if(!team) return
    createTeamLink()
    setTeamCookie()
  }, [team])

  useEffect(() => {
    if(!teamName) return
    setTeamNameCookie(teamName)
  }, [teamName])

  useEffect(() => {
    if(!sellerName) return
    setSellerNameCookie(sellerName)
  }, [sellerName])

  return (
    <div className='support-seller-page'>
      <img src={logo} alt="Fairplay logo" />
      <h2 className='clash-font'>
        Med ditt köp idag stöttar du din favoritsäljare!
      </h2>
      <div className='button-wrapper'>
        <Button
          name={'Lagets shop'}
          bgColor={'#00B266'}
          link={teamLink}
        />
        <Button
          name={'Alla produkter'}
          bgColor={'#00B266'}
          link={'/products/posters/skapa-sjalv'}
        />
      </div>
    </div>
  )
}
