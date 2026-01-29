import { menuOptions, newMenuCategories } from "../helpers/queries.jsx"
import { storeFront } from "../helpers/functions.jsx"
import { useEffect, useState } from "react"
import { kebabCase } from "lodash"
import { useParams, Link, useLocation } from "react-router-dom"

import ProductSearch from "./ProductSearch.jsx"

import useWindowWidth from "../hooks/useWindowWidth.jsx"

export default function FilterModal({ filteredProducts, productsFromProductsPage, isProductMenuOpen, setIsProductMenuOpen, setFilteredProducts, setOriginalState, setCurrentPage, productsPerPage, setPageAmount, setSearchValue, setIsMobileProductMenuOpen }) {
  const [categories, setCategories] = useState(null)
  const [products, setProducts] = useState(null)
  const [toggled, setToggled] = useState(['posters'])
  
  const { urlFilter, category } = useParams()

  const location = useLocation()

  const windowWidth = useWindowWidth()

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
    <div className="filter-modal">
        <ProductSearch 
          setFilteredProducts={setFilteredProducts} 
          products={productsFromProductsPage} 
          setOriginalState={setOriginalState}
          setCurrentPage={setCurrentPage}
          productsPerPage={productsPerPage}
          setPageAmount={setPageAmount}
          setSearchValue={setSearchValue}
          setIsMobileProductMenuOpen={setIsMobileProductMenuOpen}
        />
      <h2 className="clash-font">
        Meny
      </h2>
      {(urlFilter !== 'kategorier' && (category !== 'skapa-sjalv-alla' || category !== 'ovriga-produkter')) &&
        <p className="show-amount">
          Visar {filteredProducts?.length ? filteredProducts.length : '0'} av {productsFromProductsPage?.length ? productsFromProductsPage.length : '0'}
        </p>
      }
      <div className="menu">
        <Link className="all-products-link" to="/products/alla/produkter">
          <h4 className="clash-font">
            Produkter
          </h4>
        </Link>
        {isProductMenuOpen && 
          <div className="submenu">
          {products?.map((product, i) => (
            <div key={i}>
              <button onClick={() => openProductCategory(kebabCase(product))}>
                <h4 className={toggled?.includes(kebabCase(product)) ? 'active' : ''}>
                  {product}
                </h4>
              </button>
                {(toggled?.includes(kebabCase(product))) && 
                  <div className="category-submenu">
                    {categories?.length && JSON.parse(categories[0]?.node.fields.filter((field) => field.key === kebabCase(product))[0]?.value)?.map((cat, index) => (
                      <Link key={index} onClick={() => setIsProductMenuOpen(windowWidth > 768 ? true : false)} to={`/products/${product.toLowerCase()}/${kebabCase(cat)}`} className="category-link">
                        <p className={(product.toLowerCase() === urlFilter && kebabCase(cat) === category) ? 'active' : ''}>
                          {cat}
                        </p>
                      </Link>
                    ))}
                  </div>
                }
            </div>
          ))}
        </div>
        }
      </div>
    </div>
  )
}
