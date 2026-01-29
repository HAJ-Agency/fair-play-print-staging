import { colors } from '../helpers/constants.jsx'

import Button from './Button.jsx'

export default function FilterButtonsRow({ filteredProducts, setFilteredProducts, setIsSorted, isSorted }) {

  const sortFunction = (val) => {
    if(!val && !filteredProducts) return

    const sortedProducts = filteredProducts.sort((a, b) => {

      const getPriority = (item) => {
        if (item.node.tags.includes(val) && val === 'foreningsmotiv') return 1
        if (item.node.tags.includes(val) && val === 'personlig') return 2
        if (item.node.tags.includes(val) && val === 'foretag') return 3

        return 4
      }

      return getPriority(a) - getPriority(b)
    })

    setFilteredProducts(sortedProducts)
    setIsSorted(!isSorted)
  }

  return (
    <div className="max-width-block">
      <div className="filter-buttons-row-wrapper">
        <h3 className="clash-font">
          Sortera på
        </h3> 
        <Button 
          name={'FÖRENINGSMOTIV'} 
          color={colors.dark_green}
          hasBorder={true}
          classList={'sorting-btn'}
          action={() => sortFunction('foreningsmotiv')}
        />
        <Button 
          name={'PERSONLIG'} 
          color={colors.dark_green}
          hasBorder={true}
          classList={'sorting-btn'}
          action={() => sortFunction('skapa-sjalv')}
        />
        <Button 
          name={'FÖRETAGSPRODUKTER'} 
          color={colors.dark_green}
          hasBorder={true}
          classList={'sorting-btn'}
          action={() => sortFunction('foretag')}
        />
        <Button 
          name={'ÖVRIGA PRODUKTER'} 
          color={colors.dark_green}
          hasBorder={true}
          classList={'sorting-btn'}
          link={'/products/kategorier/ovriga-produkter'}
        />
      </div>
    </div>
  )
}
