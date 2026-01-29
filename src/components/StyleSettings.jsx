import { useState, useEffect } from 'react'

import Cookies from 'js-cookie'
import settingsWheel from '../img/settings-wheel.svg'
import cross from '../img/cross.svg'
import { storeFront } from '../helpers/functions.jsx'
import { getStyleSettingsQuery } from '../helpers/queries.jsx'

export default function StyleSettings({ ownerId, setBackgroundPos }) {
  const [stylePositions, setStylePositions] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const siteUrl = import.meta.env.VITE_SITE_URL
  const styleUrl = import.meta.env.VITE_STYLE_URL

  const token = Cookies.get('_access_token')

  const setNewBackgroundPos = (pos) => {
    if(pos && pos !== "Välj en bakgrundsposition") {
      const input = {
        style: {
          backgroundPosition: pos
        },
        ownerId: ownerId 
      }
      changeStyle(input) 
    }
  }

 const changeStyle = async (style) => {
    if(!style || !ownerId) return

    await fetch(`${siteUrl}/${styleUrl}`, {
      method: 'POST',
      headers: {
        'Authorization': token,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ style }) 
    })
    .then(response => {
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json(); 
    })
    .then(data => {
      if(data && !data.response.metafieldsSet.userErrors.length) {
        const parsedData = JSON.parse(data.response.metafieldsSet.metafields[0].value)
        setBackgroundPos(parsedData.backgroundPosition)
      }
    })
    .catch(error => {
      console.error(error);
    });
  }

  const getStyleSettings = async () => {
    const data = await storeFront(getStyleSettingsQuery)
    if(!data) return
    const parsed = JSON.parse(data.data.metaobjects.edges[0].node.fields[0].value)
    setStylePositions(parsed)
  }

  useEffect(() => {
    getStyleSettings() 
  }, [])

  return (
    <div>
      <div class="style-settings-button-wrapper">
        <button onClick={() => setIsModalOpen(true)}>
          <img src={settingsWheel} />
        </button>
      </div>
      {isModalOpen &&
        <div class="style-settings-modal">
          <div className="close-btn-wrapper">
            <button onClick={() => setIsModalOpen(false)}>
              <img src={cross} />
            </button>
          </div>
          <div>
            <h3>
              Stilinställningar
            </h3>
          </div>  
          <select onChange={(e) => setNewBackgroundPos(e.target.value)}>
            <option>
              Välj en bakgrundsposition
            </option>
            {stylePositions.map((position) => (
              <option>
                {position}
              </option>
            ))}
          </select>
        </div> 
      }
    </div>
  )
}

