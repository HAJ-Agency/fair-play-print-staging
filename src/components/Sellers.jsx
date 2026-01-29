import TeamTable from './TeamTable.jsx'
import Button from './Button.jsx'
import CreateSellerForm from './CreateSellerForm.jsx'
import plus from '../img/plus-sign.svg'

import { useState, useEffect } from 'react'

export default function Sellers({ members, memberLinks, fullTeamSlug, id, setMembers, setMemberLinks }) {
  const [newMembers, setNewMembers] = useState([])
  const [isCreateFormOpen, setIsCreateFormOpen] = useState(false)
  const [isActionOpen, setIsActionOpen] = useState(false)

  useEffect(() => {
    const combinedMembers = members?.map((member, index) => ({
      name: member,
      link: memberLinks[index],
      orders: 1043
    }));
    
    setNewMembers(combinedMembers);
 }, [members, memberLinks]);

  return (
    <>
    <div className='max-width-block'>
    <TeamTable
        title={'Säljare'}
        description={'Här är lagets alla säljare!'}
        heads={['Namn', 'Försäljning', 'Personlig länk']}
        members={newMembers}
        setNewMembers={setNewMembers}
        setIsActionOpen={setIsActionOpen}
        setMembers={setMembers}
        setMemberLinks={setMemberLinks}
        isActionOpen={isActionOpen}
        id={id}
      />
    </div>
    <div className='max-width-block'>
      <div className='button-wrapper-seller'>
        <Button
          name={'LÄGG TILL EN NY SÄLJARE'}
          icon={plus}
          color={'#274F3E'}
          hasBorder={true}
          borderColor={'#274F3E'}
          action={() => setIsCreateFormOpen(true)}
          hoverColor={'#274F3E1A'}
        />
      </div>
    </div>
    {isCreateFormOpen && 
      <CreateSellerForm
       setIsCreateFormOpen={setIsCreateFormOpen} 
       fullTeamSlug={fullTeamSlug}
       setMembers={setMembers}
       setMemberLinks={setMemberLinks}
       id={id}
      />
    }
    </>
  )
}