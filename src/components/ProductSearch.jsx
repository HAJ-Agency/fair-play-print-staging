import searchGlass from '../img/product-search-icon.png'
import { kebabCase } from 'lodash'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function ProductSearch({ products, setFilteredProducts, setOriginalState, setCurrentPage, productsPerPage, setPageAmount, setIsMobileProductMenuOpen, setSearchValue }) {
  const [hasNavigated, setHasNavigated] = useState(false)

  const navigate = useNavigate()
   
  const goSearch = (event, value) => {
    setSearchValue(value)
    if(event.key === 'Enter' && value) {
      const searchValue = kebabCase(value)
      const tempProducts = products.filter((product) => kebabCase(product.node.title).includes(kebabCase(searchValue)) || kebabCase(product.node.tags).includes(kebabCase(searchValue)))
      setFilteredProducts(tempProducts)
      setOriginalState(tempProducts)
      setCurrentPage(1)
      const filteredPageAmount = Math.ceil(tempProducts?.length / productsPerPage)
      setPageAmount(filteredPageAmount)
      setIsMobileProductMenuOpen(false)
      navigate('/products/search/produkter')
      setHasNavigated(false)
    } else if(event.key === 'Enter' && !value) {
      setFilteredProducts(products)
      setOriginalState(products)
      setCurrentPage(1)
      const filteredPageAmount = Math.ceil(products?.length / productsPerPage)
      setPageAmount(filteredPageAmount)
    } else if(event.key === 'Backspace' && !value && !hasNavigated) {
      setFilteredProducts(products)
      setOriginalState(products)
      setCurrentPage(1)
      const filteredPageAmount = Math.ceil(products?.length / productsPerPage)
      setPageAmount(filteredPageAmount)
      navigate(-1)
      setHasNavigated(true)
    }
  }

  return (
    <div className="product-search-bar">
      <img src={searchGlass} alt="Search glass" />
      <input onKeyDown={(e) => goSearch(e, e.target.value)} placeholder='Sök efter t.ex. produkt' type="text" />
    </div>
  )
}