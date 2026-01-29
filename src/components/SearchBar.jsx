import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

import Button from './Button.jsx'
import RelatedTeamsModal from './RelatedTeamsModal.jsx'
import Cookies from 'js-cookie'
import user from '../img/user.png'

export default function SearchBar ({
  placeHolder,
  icon,
  hasBorderRadius,
  borderColor,
  setTeam,
  teams,
  setFilter,
  setPlaceHolder,
  setIsPickTeam
}) {
  const [isOpen, setIsOpen] = useState(false)
  const [searchValue, setSearchValue] = useState('')
  const [dropdownData, setDropdownData] = useState(teams?.teamObject)
  const [isFromBasket, setIsFromBasket] = useState(null)
  const [relatedTeams, setRelatedTeams] = useState(null)
  const [associationLink, setAssociationLink] = useState(null)
  const [isRelatedTeamsOpen, setIsRelatedTeamsOpen] = useState(false)

  const siteURL = import.meta.env.VITE_SITE_URL
  const associatedTeamsURL = import.meta.env.VITE_ASSOCIATED_TEAMS

  const navigate = useNavigate()

  const closeModals = () => {
    setIsOpen(false)
    setIsRelatedTeamsOpen(false)
  }

  const setYourTeam = value => {
    if (!value) return
    const tempName = value
      .filter(edge => edge.node.key === 'teamName')
      .map(matchedEdge => matchedEdge.node.value)
    setPlaceHolder(tempName)
    setSearchValue('')
    setTeam(tempName)

    const tempSlug = value
      .filter(edge => edge.node.key === 'slug')
      .map(matchedEdge => matchedEdge.node.value)

    setFilter(tempSlug)
    Cookies.set('_fairplay_support_team', tempSlug)
    Cookies.set('_fairplay_support_team_name', tempName)

    setIsOpen(false)
    setIsPickTeam(false)
  }

  const searchForTeam = query => {
    if (!teams) return

    const searchHit = teams.teamObject.filter(team => {
      const teamNameMetafield = team.metafields.edges.find(
        edge => edge.node.key === 'teamName'
      )

      return (
        teamNameMetafield &&
        teamNameMetafield.node.value.toLowerCase().includes(query.toLowerCase())
      )
    })

    setDropdownData(searchHit)
  }

  const goToTeamPage = team => {
    if (team[0].node.value === 'fairplay-foundation') {
      navigate(`/foundation`)
    } else {
      navigate(`/team/${team[0].node.value}`)
    }
    setIsPickTeam(false)
  }

  const isOpenedFromBasket = () => {
    const isFromBasketCookie = Cookies.get('_is_from_basket')
    if (isFromBasketCookie === 'basket') {
      setIsFromBasket(true)
    } else {
      setIsFromBasket(false)
    }
  }

  const getRelatedTeams = async team => {
    const tag = team.metafields.edges.filter(
      edge => edge.node.key === 'teamName'
    )[0].node.value
    const slug = team.metafields.edges.filter(
      edge => edge.node.key === 'slug'
    )[0].node.value

    await fetch(`${siteURL}${associatedTeamsURL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ tag })
    })
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok')
        }
        return response.json()
      })
      .then(data => {
        setRelatedTeams(data.associatedTeams.customers.edges)
        if (!data.associatedTeams.customers.edges.length) {
          navigate(`/team/${slug}`)
          setIsOpen(false)
          setIsPickTeam(false)
        } else {
          setIsRelatedTeamsOpen(true)
        }
      })
      .catch(error => {
        console.error(error)
      })
    setAssociationLink(slug)
  }

  useEffect(() => {
    searchForTeam(searchValue)
  }, [searchValue])

  useEffect(() => {
    isOpenedFromBasket()
  }, [])

  return (
    <>
      <div
        style={{ borderColor: borderColor ? borderColor : 'grey' }}
        className={
          hasBorderRadius ? 'searchbar-wrapper has-radius' : 'searchbar-wrapper'
        }
      >
        {icon && <img src={icon} alt='Searchbar icon' />}
        <input
          onClick={() => setIsOpen(true)}
          onChange={e => setSearchValue(e.target.value)}
          placeholder={placeHolder}
          type='text'
          value={searchValue}
        />
        {isOpen && (
          <div className='dropdown'>
            {dropdownData?.map((team, key) => (
              <div className='dropdown-item' key={key}>
                <div className='img-p'>
                  <img
                    src={
                      team.metafield
                        ? team.metafield.reference.image.originalSrc
                        : user
                    }
                    alt='Team image'
                  />
                  <p>
                    {team.metafields.edges
                      .filter(edge => edge.node.key === 'teamName')
                      .map(matchedEdge => matchedEdge.node.value)}
                  </p>
                </div>
                <Button
                  name={'VÄLJ'}
                  bgColor={'#00B266'}
                  classList={'ls-padding'}
                  action={() => getRelatedTeams(team)}
                />
              </div>
            ))}
          </div>
        )}
      </div>
      {isOpen && <div onClick={closeModals} className='team-backdrop' />}
      {isRelatedTeamsOpen && (
        <RelatedTeamsModal
          teams={relatedTeams}
          setPlaceHolder={setPlaceHolder}
          setIsOpen={setIsOpen}
          setTeam={setTeam}
          setIsPickTeam={setIsPickTeam}
          setFilter={setFilter}
          setSearchValue={setSearchValue}
          associationLink={associationLink}
        />
      )}
    </>
  )
}
