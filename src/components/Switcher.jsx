import { useParams, Link } from 'react-router-dom'

import wand from '../img/wand.svg'
import store from '../img/storefront.svg'
import wandActive from '../img/wand-active.svg'
import storeActive from '../img/storefront-active.svg'

export default function Switcher() {

  const { category } = useParams()

  return (
    <div className='switcher-wrapper'>
      <Link to='/products/kategorier/skapa-sjalv-alla' className={category === 'skapa-sjalv-alla' ? 'create active' : 'create'}>
        <img src={category === 'skapa-sjalv-alla' ? wandActive : wand} alt="Wand" />
        <div className='text'>
          <h3 className='clash-font'>
            SKAPA SJÄLV
          </h3>
          <p>
            Gör dina produkter personliga
          </p>
        </div>
      </Link>
      <Link to="/products/kategorier/ovriga-produkter" className={category === 'ovriga-produkter' ? 'done active' : 'done'}>
        <img src={category === 'ovriga-produkter' ? storeActive : store} alt="Store" />
        <div className='text'>
          <h3 className='clash-font'>
            ÖVRIGA PRODUKTER
          </h3>
          <p>
            Välj bland färdiga produkter
          </p>
        </div>
      </Link>
    </div>
  )
}
