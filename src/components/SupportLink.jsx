import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import user from '../img/user.png'

export default function SupportLink({ team, teams }) {
  const [supportedLink, setSupportedLink] = useState(null)

  const getSupportedTeam = () => {
    let tempTeam = []
    const teamArray = teams.teamObject
    for (let i = 0; i < teamArray.length; i++) {
      const teamObj = teamArray[i]
      
      const metaFields = teamObj.metafields.edges

      for(let j = 0; j < metaFields.length; j++) {
        const singleFieldObj = metaFields[j]
        if(singleFieldObj.node.value === team) {
          tempTeam.push(teamObj)
        }
      }
    }
    setSupportedLink(tempTeam)
  }

  useEffect(() => {
    if(!teams) return
    getSupportedTeam()
  }, [teams, team])

  return (
    <div className='supportlink-wrapper'>
      {supportedLink?.length ? 
        <Link to={`${window.origin}/team/${supportedLink[0]?.metafields?.edges.filter((curr) => curr.node.key === 'slug')[0]?.node.value}`}>
          <img src={supportedLink[0]?.metafield?.reference.image.originalSrc ? supportedLink[0]?.metafield?.reference.image.originalSrc : user} alt={`Bild på laget: `} />
          <p>
            {supportedLink[0]?.metafields?.edges.filter((curr) => curr.node.key === 'teamName')[0]?.node.value}
          </p>
        </Link>
        :
        ''
      }
    </div>
  )
}
