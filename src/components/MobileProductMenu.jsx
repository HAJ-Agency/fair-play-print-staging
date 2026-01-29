import fairplayLogo from '../img/fairplay-logo.svg'
import cross from '../img/cross.svg'
import ProductSearch from "./ProductSearch.jsx"
import wandActive from '../img/wand-active.svg'
import storeActive from '../img/storefront-active.svg'
import Button from './Button.jsx'

import { menuOptions, newMenuCategories } from "../helpers/queries.jsx"
import { storeFront } from "../helpers/functions.jsx"
import { useEffect, useState } from "react"
import { useParams, Link, useLocation } from "react-router-dom"
import { kebabCase } from "lodash"

export default function MobileProductMenu({ setIsMobileProductMenuOpen, setFilteredProducts, productsFromProductsPage, setOriginalState, setCurrentPage, productsPerPage, setPageAmount, setSearchValue }) {
  const [categories, setCategories] = useState(null)
  const [products, setProducts] = useState(null)
  const [toggled, setToggled] = useState(['posters'])

  const { urlFilter, category } = useParams()

  const location = useLocation()

  const openProductCategory = (slug) => {
    let tempToggleArray = [...toggled]
    if(!tempToggleArray.includes(slug)) {
      tempToggleArray.push(slug)
    } else {
      tempToggleArray = tempToggleArray.filter(tempSlug => tempSlug !== slug)
    }
    setToggled(tempToggleArray)
  }

  const openOnRender = () => {
    let tempToggleArray = [...toggled]

    categories[0].node.fields.forEach((field, i) => {
      if(field.key === urlFilter) {
        tempToggleArray.push(field.key)
        setToggled(tempToggleArray)
      }
    })
  }

  const getCategories = async () => {
    const data = await storeFront(newMenuCategories)
    if(!data) return
    setCategories(data.data.metaobjects.edges)
  }

  const getProducts = async () => {
    const data = await storeFront(menuOptions)
    if(!data) return
    const tempProducts = JSON.parse(data?.data.metaobjects.edges[0].node.fields[0].value)
    setProducts(tempProducts)
  }

  useEffect(() => {
    getCategories()
  }, [])

  useEffect(() => {
    getProducts()
  }, [])

  useEffect(() => {
    if(!categories) return
    openOnRender()
  }, [categories, location])

  return (
    <div className='mobile-product-menu'>
    <div className='logo-and-cross'>
    <Link onClick={() => setIsMobileProductMenuOpen(false)} href="/">
      <img src={fairplayLogo} className='logo' alt="Fairplay logo" />
    </Link>
    <button onClick={() => setIsMobileProductMenuOpen(false)} className='cross'>
      <img src={cross} alt="Close menu" />
    </button>
    </div>
    <ProductSearch 
      setFilteredProducts={setFilteredProducts} 
      products={productsFromProductsPage} 
      setOriginalState={setOriginalState}
      setCurrentPage={setCurrentPage}
      productsPerPage={productsPerPage}
      setPageAmount={setPageAmount}
      setIsMobileProductMenuOpen={setIsMobileProductMenuOpen}
      setSearchValue={setSearchValue}
    />
     <div className='category-btns'>
     <Button
        icon={wandActive}
        name={'SKAPA SJÄLV'}
        color={'#274F3E'}
        link={'/products/kategorier/skapa-sjalv-alla'}
        action={() => setIsMobileProductMenuOpen(false)}
      />
      <Button
        icon={storeActive}
        name={'ÖVRIGA PRODUKTER'}
        color={'#274F3E'}
        link={'/products/kategorier/ovriga-produkter'}
        action={() => setIsMobileProductMenuOpen(false)}
      />
     </div>
    <div className='menu'>
    {products?.map((product, i) => (
      <>
        <button onClick={() => openProductCategory(kebabCase(product))}>
          <h4 className={toggled?.includes(kebabCase(product)) ? 'clash-font active' : 'clash-font'}>
            {product}
          </h4>
        </button>
          {(toggled?.includes(kebabCase(product))) && 
            <div className="category-submenu">
              {categories?.length && JSON.parse(categories[0]?.node.fields.filter((field) => field.key === kebabCase(product))[0]?.value)?.map((cat) => (
                <Link onClick={() => setIsMobileProductMenuOpen(false)} to={`/products/${product.toLowerCase()}/${kebabCase(cat)}`} className="category-link">
                  <p className={(product.toLowerCase() === urlFilter && kebabCase(cat) === category) ?'active' : ''}>
                    {cat}
                  </p>
                </Link>
              ))}
            </div>
          }
        </>
      ))}
     </div>
  </div>
  )
}
