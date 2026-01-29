import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

import user from '../img/user.png'

const RelatedTeamsModal = ({ teams, setPlaceHolder, setSearchValue, setTeam, setFilter, setIsOpen, setIsPickTeam, associationLink }) => {
  const [showSupportLink, setShowSupportLink] = useState(false)

  const setYourTeam = (value) => {
    if(!value) return
    const tempName = value.filter((edge) => edge.node.key === 'teamName').map((matchedEdge) => matchedEdge.node.value)
    setPlaceHolder(tempName)
    setSearchValue('')
    setTeam(tempName)

    const tempSlug = value.filter((edge) => edge.node.key === 'slug').map((matchedEdge) => matchedEdge.node.value)

    setFilter(tempSlug)
    Cookies.set('_fairplay_support_team', tempSlug)
    Cookies.set('_fairplay_support_team_name', tempName)

    setIsOpen(false)
    setIsPickTeam(false)
  }

  const doNotShowSupportAssociationLinkCheck = () => {
    for(let i = 0; i < teams.length; i++) {

      const teamTags = teams[i].node.tags

      if(teamTags) {

        if(teamTags.includes('visa-ej-forening')) {
          setShowSupportLink(false)
        } else {
          setShowSupportLink(true)
        } 
      }
    }
  }

  useEffect(() => {
    doNotShowSupportAssociationLinkCheck()
  }, [])

  return (
    <div className="related-teams-modal-wrapper">
      {teams ? 
        <div className="related-teams-modal">
          {showSupportLink && 
            <Link className="association-link" to={`/team/${associationLink}`}>
              Stötta hela föreningen
            </Link>
          }
          {teams?.map((team, i) => (
            <div className="team-item" key={i}>
              <Link onClick={() => setYourTeam(team.node.metafields.edges)} to={`/team/${team.node.metafields.edges.filter((edge) => edge.node.key === "slug")[0].node.value}`}>
                <img src={team.node.metafield ? team.node.metafield.reference.image.originalSrc : user} alt={`Logo for: ${team.node.metafields.edges.filter((edge) => edge.node.key === "teamName")[0].node.value}`} />
                <p>
                  {team.node.metafields.edges.filter((edge) => edge.node.key === "teamName")[0].node.value}
                </p>
              </Link>
            </div>
          ))}
        </div>
      :
        <div>
          <p>
            Inga relaterade lag funna. Gå till förening.
          </p>
        </div>
      }
    </div>
  )
}

export default RelatedTeamsModal
