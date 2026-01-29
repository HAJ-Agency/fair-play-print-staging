import Button from './Button.jsx'
import sorting from '../img/sorting.svg'

import { useState, useEffect } from 'react'
import { sortingData } from '../helpers/constants.jsx'
import { filter } from 'lodash'

export default function SortingButton({ filteredProducts, setFilteredProducts, setIsSorted, isSorted }) {
  const [isOpen, setIsOpen] = useState(false)
  const [value, setValue] = useState(null)
  const [chosen, setChosen] = useState('')

  const lowestPrice = () => {
    const sortedArray = filteredProducts.sort((a, b) => {
      const amountA = a.node.variants.edges[0].node.price.amount
      const amountB = b.node.variants.edges[0].node.price.amount
      return amountA - amountB
    })
    setFilteredProducts(sortedArray)
    setIsSorted(!isSorted)
  }

  const highestPrice = () => {
    const sortedArray = filteredProducts.sort((a, b) => {
      const amountA = a.node.variants.edges[0].node.price.amount
      const amountB = b.node.variants.edges[0].node.price.amount
      return amountB - amountA
    })
    setFilteredProducts(sortedArray)
    setIsSorted(!isSorted)
  }

  const sortAToZ = () => {
    const tempSorted = filteredProducts.sort((a, b) => {
      if (a.node.title < b.node.title) {
        return -1
      }
      if (a.node.title > b.node.title) {
        return 1
      }
      return 0
    })
    setFilteredProducts(tempSorted)
    setIsSorted(!isSorted)
  }

  const sortZToA = () => {
    const tempSorted = filteredProducts.sort((a, b) => {
      if (a.node.title < b.node.title) {
        return -1
      }
      if (a.node.title > b.node.title) {
        return 1
      }
      return 0
    })
    const reversedAlphabetically = tempSorted.reverse()
    setFilteredProducts(reversedAlphabetically)
    setIsSorted(!isSorted)
  }

  const sortProducts = (key) => {
    switch (key) {
      case 0:
        lowestPrice()
        setIsOpen(false)
        break;
      case 1:
        highestPrice()
        setIsOpen(false)
        break;
      case 2:
        sortAToZ()
        setIsOpen(false)
        break;
      case 3:
        sortZToA()
        setIsOpen(false)
        break;
      default:
        break;
    }
  }

  useEffect(() => {
    sortProducts(value)
  }, [value])

  return (
    <>
      <div className='sorting-button-wrapper'>
        <Button
          name={chosen ? chosen : 'SORTERA'}
          color={chosen ? '#00B266' : '#60766D'}
          hasBorder={true}
          borderColor={'#D0D5DD'}
          icon={sorting}
          classList={'is-reversed'}
          action={() => setIsOpen(!isOpen)}
        />
        {isOpen && 
          <div className="dropdown">
            {sortingData?.map((sort, key) => (
              <div onClick={() => {setValue(key); setChosen(sort)} } className="dropdown-item" key={key}>
                <div className="img-p">
                  <p>
                    {sort}
                  </p>
                </div>
              </div>
            ))}
          </div>
        }
      </div>

      {isOpen && 
        <div onClick={() => setIsOpen(false)} className='sorting-backdrop' />
      }
    </>
  )
}
