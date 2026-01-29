import { useState, useEffect } from 'react'
import { filterData } from '../helpers/constants.jsx'

import Button from './Button.jsx'
import arrowDown from '../img/arrow-down.svg'
import arrowUp from '../img/arrow-up.svg'

export default function FilterButton({ isProductMenuOpen, setIsProductMenuOpen }) {

  return (
    <>
      <div className='filter-button-wrapper'>
        <Button
          name={'PRODUKTER'}
          color={'#60766D'}
          hasBorder={true}
          borderColor={'#D0D5DD'}
          classList={'is-reversed'}
          icon={isProductMenuOpen ? arrowUp : arrowDown}
          action={() => setIsProductMenuOpen(!isProductMenuOpen)}
        />
      </div>
    </>
  )
}
