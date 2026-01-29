import { scrollToTop } from '../helpers/functions.jsx'
import { useEffect } from 'react'

import susPic from '../img/sustainability.svg'

export default function SustainabilityPage() {
  useEffect(() => {
    scrollToTop()
  }, [])
  
  return (
    <div className="sustainability-page">
      <div className='max-width-block'>
        <div className='info-image-wrapper'>
          <div className="information-block">
            <h1 className="clash-font">
              Fair för både människa och jord
            </h1>
            <h2>
              Hos oss på Fair Play Print lägger vi stor vikt i att även vara Fair mot vår miljö och där vi ständigt jobbar mot ett hållbart miljöarbete.
            </h2>
            <h3 className="clash-font">
              Hållbarhets- och miljöarbetet
            </h3>
            <p>
              Vi trycker allting Print on demand (POD). Vi trycker endast de exakta upplagorna som våra kunder beställer. Som resultat av detta minskar resursanvändningen i form av papper, bläck och energi. Det minskar även den totala koldioxidutsläppen från tryckprocessen.
            </p>
            <p>
              Genom att minska behovet av transport för att leverera och lagra stora tryckupplagor minskar även den miljömässiga påverkan från transporter. Tryck i Sverige Samtliga produkter trycks på vårt noga utvalda, svenska tryckeri <a href="https://exakta.se/print">Exakta Print</a>. Exakta Print har ett långgående miljöarbete som säkerställer hållbara produktions- och distributionslösningar som går hand i hand med Fair Play Prints hållbarhetsarbete. 
            </p>
            <p>
              Mer om Exakta Prints hållbarhetsarbete och certifieringar kan ni läsa <a href="https://exakta.se/hallbarhet-vart-hallbarhetsarbete">här</a>. FSC-märkt Våra posters trycks enbart på papperskvalitéer som är FSC-märkt.
            </p>
          </div>
          <img src={susPic} alt="Sustainability" />
        </div>
      </div>
    </div>
  )
}
