import arrowDown from '../img/arrow-down.svg'
import arrowUp from '../img/arrow-up.svg'
import { createCorrectDecimal } from '../helpers/functions.jsx'

import { useState, useEffect } from 'react'

export default function DropDown({ product, size, setSize, setVariantId }) {
  const [isOpen, setIsOpen] = useState(false)
  const [price, setPrice] = useState('')
  const [currency, setCurrency] = useState('')

  useEffect(() => {
    setPrice('')
    setCurrency('')
    setSize('')
    setIsOpen(false)
  }, [product])

  const updateTarget = (item) => {
    const tempId = item.node.id
    setVariantId(tempId)
    const tempSize = item.node.selectedOptions[0].value
    setSize(tempSize)
    const tempPrice = item.node.price.amount
    setPrice(tempPrice)
    const tempCurr = item.node.price.currencyCode
    setCurrency(tempCurr)
    setIsOpen(false)
  }

  return (
    <>
      {isOpen && 
        <div onClick={() => setIsOpen(false)} className='dropdown-backdrop' />
      }

      <div className='relative-wrapper'>
        <div onClick={() => setIsOpen(!isOpen)} className='dropdown-wrapper'>
          <p className='clash-font'>
          {size !== '' ? size : 'Välj en storlek'}
          </p>
          <div className='price-img-wrapper'>
            <p className='clash-font'>
              {price !== '' ? createCorrectDecimal(price) : ''} {' '}
              {currency !== '' ? currency : ''}
            </p>
            <img src={isOpen ? arrowUp : arrowDown} alt="Arrow" />
          </div>
        </div>

        {isOpen && 
          <div  className='dropdown-items'>
            {product.node.variants.edges?.map((item, key) => (
              <div onClick={() => updateTarget(item)} className='item' key={key}>
                <p className='clash-font'>
                  {item.node.selectedOptions[0].value} cm
                </p>
                <div className='price-wrapper'>
                  <p className='clash-font'>
                    {createCorrectDecimal(item.node.price.amount)}
                  </p>
                  <p className='clash-font'>
                    {item.node.price.currencyCode}
                  </p>
                </div>
              </div>
            ))}
          </div>
        }
      </div>
    </>
  )
}
