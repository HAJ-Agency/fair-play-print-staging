import { useEffect, useState, useCallback } from 'react'

import Button from './Button.jsx'
import heartSmiley from '../img/heart-smiley.svg'
import searchGlass from '../img/green-search.svg'
import smallCross from '../img/small-cross.svg'
import cross from '../img/cross.svg'
import PickTeam from './PickTeam.jsx'
import Cookies from 'js-cookie'

export default function ChooseClub ({
  param,
  isPickTeam,
  setIsPickTeam,
  team,
  setTeam,
  teams,
  setTeams,
  setFilter
}) {
  const [scaled, setScaled] = useState(false)

  const teamsURL = import.meta.env.VITE_ALL_TEAMS
  const associatedTeamsURL = import.meta.env.VITE_ASSOCIATED_TEAMS
  const siteURL = import.meta.env.VITE_SITE_URL

  const setIsFromBasketCookieAndOpenPickTeam = () => {
    Cookies.remove('_is_from_basket')
    Cookies.set('_is_from_basket', 'choose_club')
    setIsPickTeam(true)
  }

  const setRandom = () => {
    if (!teams) return
    const random =
      teams.teamObject[Math.floor(Math.random() * teams.teamObject.length)]

    const tempTeam = random.metafields.edges.filter(
      team => team.node.key === 'teamName'
    )

    setTeam(tempTeam[0].node.value)
    Cookies.set('_fairplay_support_team', tempTeam[0].node.value)
  }

  const removeTeam = () => {
    setTeam('')
    Cookies.remove('_fairplay_support_team')
    Cookies.remove('_fairplay_support_team_name')
  }

  const scaleUp = () => {
    setTimeout(() => {
      setScaled(true)
    }, 300)
    setTimeout(() => {
      setScaled(false)
    }, 1800)
  }

  useEffect(() => {
    scaleUp()
    setTeam(team)
  }, [setTeam, team])

  useEffect(() => {
    if (!isPickTeam) scaleUp()
  }, [isPickTeam])

  useEffect(() => {
    if (!param) return
    Cookies.set('_fairplay_support_team', param)
    setTeam(param)
  }, [param, setTeam])

  const getTeams = useCallback(
    async query => {
      await fetch(`${siteURL}${teamsURL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ query })
      })
        .then(response => {
          if (!response.ok) {
            throw new Error('Network response was not ok')
          }
          return response.json()
        })
        .then(data => {
          setTeams(data)
        })
        .catch(error => {
          console.error(error)
        })
    },
    [siteURL, teamsURL, setTeams]
  )

  const getRelatedTeams = useCallback(
    async tag => {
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
        .catch(error => {
          console.error(error)
        })
    },
    [siteURL, associatedTeamsURL]
  )

  const setTeamFromCookie = useCallback(() => {
    const cookie = Cookies.get('_fairplay_support_team')
    if (!teams) return
    const tempTeamMetafields = teams.teamObject
      .filter(team =>
        team.metafields.edges.some(edge => edge.node.value === cookie)
      )
      .map(team => team.metafields)
    const tempTeamName = tempTeamMetafields[0]?.edges.filter(
      field => field.node.key === 'teamName'
    )
    if (!tempTeamName) return
    setTeam(tempTeamName[0].node.value)
  }, [teams, setTeam])

  useEffect(() => {
    getTeams()
  }, [getTeams])

  useEffect(() => {
    getRelatedTeams()
  }, [getRelatedTeams])

  useEffect(() => {
    setTeamFromCookie()
  }, [setTeamFromCookie])

  return (
    <>
      <div className='chooser-wrapper'>
        <img
          className={scaled ? 'smiley scale' : 'smiley'}
          src={heartSmiley}
          alt='Heart smiley emoji'
        />
        <p>{team ? 'Ditt köp stödjer nu:' : 'Välj vilka du vill stödja:'}</p>
        <div className='custom-input'>
          <img src={searchGlass} alt='Searchglass' />
          <input
            value={team ? team : ''}
            onChange={() => {}}
            onClick={() => setIsFromBasketCookieAndOpenPickTeam()}
            type='text'
            placeholder='Sök lag'
          />
          {team && (
            <img
              onClick={removeTeam}
              className='remove-team'
              src={smallCross}
              alt='Remove team'
            />
          )}
        </div>
        <Button
          name={team ? 'ÄNDRA VAL' : 'VÄLJ SLUMPMÄSSIG'}
          color={'#60766D'}
          classList={'has-deco'}
          action={
            team ? () => setIsFromBasketCookieAndOpenPickTeam() : setRandom
          }
        />
      </div>
      {isPickTeam && (
        <div className='pick-team-modal-wrapper'>
          <div className='pick-team-modal'>
            <div className='heading-close'>
              <h3 className='clash-font'>Välj en förening att stödja</h3>
              <button onClick={() => setIsPickTeam(false)}>
                <img src={cross} alt='Close modal' />
              </button>
            </div>
            <PickTeam
              teams={teams}
              setTeams={setTeams}
              team={team}
              setTeam={setTeam}
              setIsPickTeam={setIsPickTeam}
              setFilter={setFilter}
            />
          </div>
        </div>
      )}
    </>
  )
}
