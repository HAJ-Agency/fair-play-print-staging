import { useState, useEffect } from 'react'
import { useParams, useLocation } from 'react-router-dom'
import { productPageHtmlContent } from '../helpers/queries.jsx'
import { scrollToTop, getPageAmount, storeFront, sortAToZ } from '../helpers/functions.jsx'
import { kebabCase } from 'lodash'

import CategoryGrid from '../components/CategoryGrid.jsx'
import ChooseClub from '../components/ChooseClub.jsx'
import Filter from '../components/Filter.jsx'
import FilterModal from '../components/FilterModal.jsx'
import MobileProductMenu from '../components/MobileProductMenu.jsx'
import ProductGrid from "../components/ProductGrid.jsx"
import SupportLink from '../components/SupportLink.jsx'
import Switcher from '../components/Switcher.jsx'

import arrowLeft from '../img/arrow-left.svg'
import arrowRight from '../img/arrow-right.svg'
import Cookies from 'js-cookie'

export default function ProductPage({ products, setProducts, isPickTeam, setIsPickTeam, team, setTeam, teams, setTeams, filter, setFilter, setIsEditorOpen }) {
  const [currentPage, setCurrentPage] = useState(1)
  const [filteredProducts, setFilteredProducts] = useState(null)
  const [pages, setPages] = useState(null)
  const [pageAmount, setPageAmount] = useState(0)
  const [loaded, setLoaded] = useState(false)
  const [currentProducts, setCurrentProducts] = useState(null)
  const [isSorted, setIsSorted] = useState(false)
  const [supportTeamCookie, setSupportTeamCookie] = useState('')
  const [originalState, setOriginalState] = useState(null)
  const [heading, setHeading] = useState(null)
  const [description, setDescription] = useState(null)
  const [url, setUrl] = useState(null)
  const [categoryFilter, setCategoryFilter] = useState(null)
  const [isProductMenuOpen, setIsProductMenuOpen] = useState(true)
  const [isMobileProductMenuOpen, setIsMobileProductMenuOpen] = useState(false)
  const [searchValue, setSearchValue] = useState("")
  
  const productsPerPage = 25

  const { urlFilter, category } = useParams()

  const location = useLocation()

  const checkIsEditorOpen = () => {
    const tempLocation = window.location.href
    if(!tempLocation.includes('editor')) {
      setIsEditorOpen(false)
    }
  }

  const filterOnUrl = () => {
    if(categoryFilter === 'all' || categoryFilter === 'alla') {
      setFilter(null)
      const tempProducts = products?.filter((product) => product.node.tags.includes(urlFilter))
      const tempSorted = sortAToZ(tempProducts)
      setFilteredProducts(tempSorted)
      setOriginalState(tempSorted)
      setCurrentPage(1)
      const filteredPageAmount = Math.ceil(tempSorted?.length / productsPerPage)
      setPageAmount(filteredPageAmount)
    } else if(categoryFilter === 'fasta-motiv' && urlFilter !== 'alla') {
      const tempProducts = products?.filter((product) => !product.node.tags.includes('skapa-sjalv') && product.node.tags.includes(urlFilter))
      const tempSorted = sortAToZ(tempProducts)
      setFilteredProducts(tempSorted)
      setOriginalState(tempSorted)
      setCurrentPage(1)
      const filteredPageAmount = Math.ceil(tempSorted?.length / productsPerPage)
      setPageAmount(filteredPageAmount)
    } else if(categoryFilter === 'fasta-motiv' && urlFilter === 'alla') {
      const tempProducts = products?.filter((product) => !product.node.tags.includes('skapa-sjalv') && !product.node.tags.includes('ramar'))
      const tempSorted = sortAToZ(tempProducts)
      setFilteredProducts(tempSorted)
      setOriginalState(tempSorted)
      setCurrentPage(1)
      const filteredPageAmount = Math.ceil(tempSorted?.length / productsPerPage)
      setPageAmount(filteredPageAmount)
    } else if (categoryFilter === 'produkter' && urlFilter === 'alla') {
      const tempProducts = products?.sort((a, b) => {
        if(a.node.tags.includes('ramar')) return 1
        if(b.node.tags.includes('ramar')) return -1
        return 0
      })
      const tempSorted = sortAToZ(tempProducts)
      setFilteredProducts(tempSorted)
      setOriginalState(tempSorted)
      setCurrentPage(1)
      const filteredPageAmount = Math.ceil(tempSorted?.length / productsPerPage)
      setPageAmount(filteredPageAmount)
    } else if (categoryFilter === 'foreningsmotiv' && urlFilter === 'alla') {
      const tempProducts = products?.filter((product) => product.node.tags.includes('foreningsmotiv'))
      const tempSorted = sortAToZ(tempProducts)
      setFilteredProducts(tempSorted)
      setOriginalState(tempSorted)
      setCurrentPage(1)
      const filteredPageAmount = Math.ceil(tempSorted?.length / productsPerPage)
      setPageAmount(filteredPageAmount)
    } else if (categoryFilter === 'produkter' && urlFilter === 'search') {
      const tempProducts = products?.filter((product) => kebabCase(product.node.title).includes(kebabCase(searchValue)) || kebabCase(product.node.tags).includes(kebabCase(searchValue)))
      setFilteredProducts(tempProducts)
      setOriginalState(tempProducts)
      setCurrentPage(1)
      const filteredPageAmount = Math.ceil(tempProducts?.length / productsPerPage)
      setPageAmount(filteredPageAmount)
    } else {
      const tempProducts = products?.filter((product) => product.node.tags.includes(url) && product.node.tags.includes(categoryFilter))
      const tempSorted = sortAToZ(tempProducts)
      setFilteredProducts(tempSorted)
      setOriginalState(tempSorted)
      setCurrentPage(1)
      const filteredPageAmount = Math.ceil(tempSorted?.length / productsPerPage)
      setPageAmount(filteredPageAmount)
    }
  }

  const filterOnCategories = () => {
    let tempProducts
    
    if(Array.isArray(filter)) {
      tempProducts = products?.filter((product) => product.node.tags.includes(filter[0]))
    } else {
      tempProducts = products?.filter((product) => product.node.tags.includes(filter))
    }
    setFilteredProducts(tempProducts)
    setOriginalState(tempProducts)
    setCurrentPage(1)
  }
  
  const pagination = (value) => {
    setLoaded(true)
    scrollToTop(200)
    setTimeout(() => {
      setCurrentPage(value)
      setLoaded(false)
    }, 500);
  }
  
  const goToPreviousPage = () => {
    setLoaded(true)
    scrollToTop(200)
    setTimeout(() => {
      setCurrentPage((prevPage) => prevPage - 1);
      setLoaded(false)
    }, 500);
  }
  
  const goToNextPage = () => {
    setLoaded(true)
    scrollToTop(200)
    setTimeout(() => {
      setCurrentPage((prevPage) => prevPage + 1);
      setLoaded(false)
    }, 500);
  }
  
  const getSupportTeam = () => {
    const cookie = Cookies.get('_fairplay_support_team')
    if(!cookie) return
    setSupportTeamCookie(cookie)
  }
  
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  
  const getProductPageInfo = async () => {
    const data = await storeFront(productPageHtmlContent)
    if(!data) return
    setHeading(data.data.article.title)
    setDescription(data.data.article.contentHtml)
  }
  
  useEffect(() => {
   checkIsEditorOpen()
  }, [location])
  
  useEffect(() => {
    setFilteredProducts(products)
    setOriginalState(products)
  }, [products])
  
  useEffect(() => {
    setLoaded(true)
    setCurrentProducts(filteredProducts?.slice(indexOfFirstProduct, indexOfLastProduct))
    setTimeout(() => {
      setLoaded(false)
    }, 300);
  }, [isSorted, indexOfFirstProduct, indexOfLastProduct, filteredProducts])

  useEffect(() => {
    if(!pageAmount) return
    
    if(isNaN(pageAmount)) return
    setPages(getPageAmount(pageAmount))
  }, [pageAmount, filteredProducts])

  useEffect(() => {
    scrollToTop()
    getProductPageInfo()
    getSupportTeam()
  }, [])

  useEffect(() => {
    if(filter) {
      filterOnCategories()
    }
  }, [filter])

  useEffect(() => {
    if(!urlFilter) return
    setUrl(urlFilter)
  }, [urlFilter])

  useEffect(() => {
    if(!category) return
    setCategoryFilter(category) 
  }, [category])

  useEffect(() => {
    if(!url) return
    filterOnUrl()
  }, [url, products, categoryFilter])

  return (
    <div className="product-page">
      {isMobileProductMenuOpen &&
        <MobileProductMenu
          setIsMobileProductMenuOpen={setIsMobileProductMenuOpen}
          setFilteredProducts={setFilteredProducts}
          productsFromProductsPage={products}
          setOriginalState={setOriginalState}
          setCurrentPage={setCurrentPage}
          productsPerPage={productsPerPage}
          setPageAmount={setPageAmount}
          setSearchValue={setSearchValue}
        />
      }
      <div className='chooser-component-wrapper'>
        <ChooseClub
          teams={teams} 
          setTeams={setTeams} 
          team={team} 
          setTeam={setTeam} 
          isPickTeam={isPickTeam}
          setIsPickTeam={setIsPickTeam}
          setFilter={setFilter}
        />
      </div>
      <div className="heading-wrapper">
        <h1 className="clash-font">
          {heading}
        </h1>
        <div dangerouslySetInnerHTML={{ __html: description }} />
        <SupportLink
          team={team}
          teams={teams}
        />
      </div>
        <Switcher />
      {(urlFilter !== 'kategorier' && (category !== 'skapa-sjalv-alla' || category !== 'ovriga-produkter')) && 
        <Filter
          filteredProducts={filteredProducts}
          setFilteredProducts={setFilteredProducts}
          setIsSorted={setIsSorted}
          isSorted={isSorted}
          originalState={originalState}
          isProductMenuOpen={isProductMenuOpen}
          setIsProductMenuOpen={setIsProductMenuOpen}
        />
      }
        <div className='max-width-block'>
          <div className='filter-grid-wrapper'>
            <div className='open-mobile-menu-btn-wrapper'>
              <button onClick={() => setIsMobileProductMenuOpen(true)} className='open-mobile-menu-btn'>
                <h3 className='clash-font'>
                  Meny
                </h3>
              </button>
            </div>
            <FilterModal
              setFilter={setFilter}
              setFilteredProducts={setFilteredProducts}
              filteredProducts={filteredProducts}
              productsFromProductsPage={products}
              isProductMenuOpen={isProductMenuOpen}
              setIsProductMenuOpen={setIsProductMenuOpen}
              setIsMobileProductMenuOpen={setIsMobileProductMenuOpen}
              setOriginalState={setOriginalState}
              setCurrentPage={setCurrentPage}
              productsPerPage={productsPerPage}
              setPageAmount={setPageAmount}
              setSearchValue={setSearchValue}
            />
            {(urlFilter !== 'kategorier' && (category !== 'skapa-sjalv-alla' || category !== 'ovriga-produkter') ) &&
              <ProductGrid 
                setCurrentPage={setCurrentPage} 
                products={currentProducts} 
                setProducts={setProducts} 
                setFilteredProducts={setFilteredProducts}
                loaded={loaded} 
                isPickTeam={isPickTeam}
              /> 
            }
            {(urlFilter === 'kategorier' && (category === 'skapa-sjalv-alla' || category === 'ovriga-produkter')) &&
              <CategoryGrid
                urlFilter={urlFilter}
                categoryFilter={category}
                location={location}
              />
            }
          </div>
        </div>
       {(urlFilter !== 'kategorier' && (category !== 'skapa-sjalv-alla' || category !== 'ovriga-produkter')) &&       
        <div className='max-width-block'>
          {pages?.length > 1 &&          
          <div className='pagination'>
            <button className='arrow-button' onClick={goToPreviousPage} disabled={currentPage === 1}>
              <img src={arrowLeft} alt="Arrow left" />
              <p>
                Föregående
              </p>
            </button>
            <div className='pages'>
              {pages?.length && pages?.map((number) => (
              <button onClick={() => pagination(number + 1)} key={number} className={currentPage === number + 1 && 'active'}>
                <p>
                  {number + 1}
                </p>
              </button>
              ))}
            </div>
            <button className='arrow-button' onClick={goToNextPage} disabled={ indexOfLastProduct >= filteredProducts?.length}>
              <p>
                Nästa
              </p>
              <img src={arrowRight} alt="Arrow right" />
            </button>
          </div>
          }
        </div>
       }
    </div>
  )
}
