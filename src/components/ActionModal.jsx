import { useState } from 'react'
import { PropagateLoader } from 'react-spinners'

import Button from "./Button.jsx"

export default function ActionModal({ setIsActionOpen, title, actionButtonTitle, action, actionMessage, isModalCreateTeam, verificationLink, setIsCreateFormOpen, contactLink, isModalCreateSeller }) {
  const [isActionClicked, setIsActionClicked] = useState(false)
  const [isAnimation, setIsAnimation] = useState(false)

  const doAction = () => {
    if(!isModalCreateTeam) {
      setIsActionClicked(true)
      setIsAnimation(true)
      setTimeout(() => {
        setIsAnimation(false)
      }, 1100); 
      setTimeout(() => {
        setIsActionOpen(false)
      }, 1900)
      if(action) action()
    } else {
        if(action) action()
        setIsActionClicked(true) 
        setTimeout(() => {
          if(isModalCreateSeller) {
            setIsActionOpen(false)
            setIsCreateFormOpen(false)
          }
        }, 1000)
    }
 }

  return (
    <div className="action-modal-wrapper">
      <div className="action-backdrop">
        <div className="action-modal">
          {!isAnimation ? 
            <>
              <h3 className="clash-font">
                {isActionClicked ? actionMessage : title}
              </h3>
              {verificationLink &&
                <Button
                  name={'Verifiera konto'}
                  bgColor={'#00B266'}
                  link={verificationLink}
                />
              }
              {!isActionClicked &&
                <div className="buttons-wrapper">
                  {contactLink ?
                    <Button
                      name={actionButtonTitle}
                      bgColor={'#00B266'}
                      link={contactLink}
                    />
                    :
                    <Button
                      name={actionButtonTitle}
                      bgColor={'#00B266'}
                      action={doAction}
                    />
                  }
                  <Button
                    name={'Avbryt'}
                    bgColor={'red'}
                    action={() => setIsActionOpen(false)}
                  />
                </div>
              }
            </>
            :
            <PropagateLoader color={'#274F3E'} />
          }
        </div>
      </div>
    </div>
  )
}
