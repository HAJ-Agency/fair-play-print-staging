import { useState } from 'react'

import Button from './Button.jsx'
import TipForm from './TipForm.jsx'
import SearchBar from './SearchBar.jsx'
import searchGlass from '../img/searchglass.svg'
import Cookies from 'js-cookie'

export default function PickTeam({ team, setTeam, setIsPickTeam, teams, setTeams, setFilter }) {
  const [placeHolder, setPlaceHolder] = useState("Sök efter ditt lag")
  const [isTipFormOpen, setIsTipFormOpen] = useState(false)

  const setRandom = () => {
    if(!teams) return
    const random = teams.teamObject[Math.floor(Math.random() * teams.teamObject.length)]

    const tempTeam = random.metafields.edges.filter((team) => team.node.key === 'teamName')

    setTeam(tempTeam[0].node.value)
    Cookies.set('_fairplay_support_team', tempTeam[0].node.value)
  }
  
  return (
    <>
    <div className='pickteam-wrapper'>
      <div className='pickteam'>
        <SearchBar
          hasBorderRadius={true}
          icon={searchGlass}
          placeHolder={team ? team : placeHolder}
          team={team}
          setTeam={setTeam}
          teams={teams}
          setTeams={setTeams}
          setFilter={setFilter}
          setPlaceHolder={setPlaceHolder}
          setIsPickTeam={setIsPickTeam}
        />        
        <Button
          name={'VÄLJ SLUMPMÄSSIG'}
          color={'#274F3E'}
          classList={'has-deco'}
          action={setRandom}
        />
      </div>
    </div>
    <button className='tip-us-btn' onClick={() => setIsTipFormOpen(!isTipFormOpen)}>
      <p>
        Saknas ditt lag? <strong>Tipsa oss här</strong> så tar vi kontakt med föreningen.
      </p>
    </button>
      <TipForm isTipFormOpen={isTipFormOpen} />
    </>
  )
}
