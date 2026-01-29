import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { scrollToTop, getPageAmount, getId } from '../helpers/functions.jsx'
import { colors } from '../helpers/constants.jsx'

import user from '../img/user.png'
import mail from '../img/green-email.svg'
import copy from '../img/green-copy.svg'
import ChooseClub from '../components/ChooseClub.jsx'
import Button from '../components/Button.jsx'
import ProductGrid from '../components/ProductGrid.jsx'
import arrowLeft from '../img/arrow-left.svg'
import arrowRight from '../img/arrow-right.svg'
import Filter from '../components/Filter.jsx'
import FootballSpinner from '../components/FootballSpinner.jsx'
import FilterButtonsRow from '../components/FilterButtonsRow.jsx'

export default function PublicTeamPage({ products, setProducts, editableProducts, isPickTeam, setIsPickTeam, team, setTeam, teams, setTeams }) {
  const [customer, setCustomer] = useState(null)
  const [currentPage, setCurrentPage] = useState(1);
  const [filteredProducts, setFilteredProducts] = useState(null)
  const [view, setView] = useState('done')
  const [pages, setPages] = useState(null)
  const [pageAmount, setPageAmount] = useState(0)
  const [loaded, setLoaded] = useState(false)
  const [currentProducts, setCurrentProducts] = useState(null)
  const [isSorted, setIsSorted] = useState(false)
  const [teamName, setTeamName] = useState('')
  const [email, setEmail] = useState('')
  const [description, setDescription] = useState('')
  const [url, setUrl] = useState('')
  const [copied, setCopied] = useState(false)
  const [profilePic, setProfilePic] = useState('')
  const [originalState, setOriginalState] = useState(null)
  const [holidayProduct, setHolidayProduct] = useState(null)
  const [customerBgImage, setCustomerBgImage] = useState(null)
  const [backgroundPos, setBackgroundPos] = useState(null)

  const { teamParam } = useParams()

  const customerURL = import.meta.env.VITE_CUSTOMER_URL
  const siteURL = import.meta.env.VITE_SITE_URL
  const productsPerPage = 25

  const filteredPageAmount = Math.ceil(filteredProducts?.length / productsPerPage)

  useEffect(() => {
    setPageAmount(filteredPageAmount)
  }, [isSorted])

  useEffect(() => {
    setFilteredProducts(products)
    setOriginalState(products)
  }, [products])

  const getHolidayProduct = () => {
    const tempProduct = products?.filter((curr) => curr.node.tags.includes(teamParam) && curr.node.tags.includes('julkit'))
    setHolidayProduct(tempProduct)
  }

  const indexOfLastProduct = currentPage * productsPerPage
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage

  useEffect(() => {
    if(!products) return
    getHolidayProduct()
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
}, [pageAmount])

  useEffect(() => {
    scrollToTop()
  }, [])

  const pagination = (value) => {
    setLoaded(true)
    scrollToTop(200)
    setTimeout(() => {
      setCurrentPage(value)
      setLoaded(false)
    }, 300);
  }

  const goToPreviousPage = () => {
    setLoaded(true)
    scrollToTop(200)
    setTimeout(() => {
      setCurrentPage((prevPage) => prevPage - 1);
      setLoaded(false)
    }, 300);
  }

  const goToNextPage = () => {
    setLoaded(true)
    scrollToTop(200)
    setTimeout(() => {
      setCurrentPage((prevPage) => prevPage + 1);
      setLoaded(false)
    }, 300);
  }

  const tag = { tag: teamParam }

  const getTeam = async () => {
    if(!tag) return

    await fetch(`${siteURL}${customerURL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(tag) 
    })
    .then(response => {
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json(); 
    })
    .then(data => {
      setCustomer(data)
    })
    .catch(error => {
      console.error(error);
    });
  }

  useEffect(() => {
    getTeam()
  }, [teamParam])

  useEffect(() => {
    if(!customer) return
    const tempBackgroundPos = customer.customerMetafields.filter((curr) => curr.key === 'customer_style_settings')
    if(tempBackgroundPos && tempBackgroundPos.length) {
      const parsedPos = JSON.parse(tempBackgroundPos[0]?.value)
      if(parsedPos) {
        setBackgroundPos(parsedPos.backgroundPosition)
      }
    }
    const tempBgImage = customer.customerBgImage.customer.metafield?.reference.image.originalSrc
    setCustomerBgImage(tempBgImage)
    const tempName = customer.customerMetafields?.filter((curr) => curr.key === 'teamName')
    if(tempName) {
      setTeamName(tempName[0]?.value)
      setTeam(tempName[0]?.value)
      const tempEmail = customer?.filteredCustomers[0]?.email
      setEmail(tempEmail)
      const tempDesc = customer?.customerMetafields.filter((curr) => curr.key === 'description')
      setDescription(tempDesc[0]?.value)
      const tempPic = customer?.customerImage.customer?.metafield?.reference.image.originalSrc
      setProfilePic(tempPic)
    } else {
      window.location.href = '/'
    }
  }, [customer])

  const copyToClip = () => {
    navigator.clipboard.writeText(url);
    setCopied(true)
    setTimeout(() => {
      setCopied(false)
    }, 1000);
  }

  useEffect(() => {
    const currUrl = new URL(window.location.href)
    setUrl(currUrl.href)
  }, [])

  return (
    <>
    {customer ? 
      <div className='public-team-page-wrapper'>
      <div className='chooser-component-wrapper'>
        <ChooseClub 
          param={teamParam}
          teams={teams} 
          setTeams={setTeams} 
          team={team} 
          setTeam={setTeam} 
          isPickTeam={isPickTeam}
          setIsPickTeam={setIsPickTeam}
        />
      </div>
      <div className='max-width-block'>
        <div className='profile-block-wrapper'>
          <div className='green-block' style={{ backgroundImage: `url(${customerBgImage ? customerBgImage : ''})`, backgroundPosition: backgroundPos && backgroundPos}} />
          <div className='profile-block'>
            <div className='info-and-img'>
              <img className='profile-pic' src={profilePic ? profilePic : user} alt="Profile picture" />
              <div className='profile-info'>
                <h3 className='clash-font'>
                  {teamName ? teamName : 'Mitt lag'}
                </h3>
              </div>
            </div>
            <div className='copy-and-email'>
              <p>
                Dela länk till lagets webbshop
              </p>
              <div className='button-wrapper'>
                <Button
                  name={copied ? 'KOPIERAD!' : 'KOPIERA LÄNK'}
                  color={'#274F3E'}
                  hasBorder={true}
                  borderColor={'#274F3E'}
                  icon={copy}
                  action={copyToClip}
                />
                <a className='mail-link-button has-border' href={`mailto:?subject=Stöd ${teamName ? teamName : 'ditt lag'} när du handlar!&body=Här är länken till våra produkter på Fair Play Print: ${url}`}>
                  <img src={mail} alt="Email" />
                  MAILA LÄNK
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className='max-width-block'>
        <div className='qr-description-block'>
          <div className='information-block'>
            <h3 className='clash-font'>
              Om {teamName ? teamName : 'Laget'}
            </h3>
            <div className="description">
              {description ? description : 'Laget har inte angett någon beskrivning'}
            </div>
          </div>
          <div className="divider" />
          {holidayProduct?.length ? 
          <>
            <div className='holiday-ad'>
            <div className="info">
              <h3 className='clash-font'>
                {holidayProduct && holidayProduct[0].node.title}
              </h3>
              <p>
                {holidayProduct && holidayProduct[0].node.description}
              </p>
              <div className="button-wrapper">
                <Button
                  name={'KÖP JULKIT'}
                  bgColor={colors.light_green}
                  link={`/product/${getId(holidayProduct && holidayProduct[0].node.id)}`}
                />
              </div>
            </div>
            <img src={holidayProduct && holidayProduct[0].node.images.edges[0].node.url} alt="Holiday product" />
          </div>
          </>
          : ''
          }
        </div>
      </div>
      <FilterButtonsRow 
        filteredProducts={filteredProducts}
        setFilteredProducts={setFilteredProducts}
        setIsSorted={setIsSorted}
        isSorted={isSorted}
      />
      <Filter
        filteredProducts={filteredProducts}
        setFilteredProducts={setFilteredProducts}
        setIsSorted={setIsSorted}
        isSorted={isSorted}
        originalState={originalState}
      />
      <ProductGrid
        setCurrentPage={setCurrentPage}
        setFilteredProducts={setFilteredProducts}
        filteredProducts={filteredProducts}
        products={currentProducts} 
        setProducts={setProducts} 
        view={view} 
        loaded={loaded}
        filter={teamParam} 
        isSorted={isSorted}
        setIsSorted={setIsSorted}
      />
      <div className='max-width-block'>
          <div className='pagination'>
            <button className='arrow-button' onClick={goToPreviousPage} disabled={currentPage === 1}>
              <img src={arrowLeft} alt="Arrow left" />
              <p>
                Föregående
              </p>
            </button>
            <div className='pages'>
              {pages?.map((number) => (
              <button onClick={() => pagination(number + 1)} key={number} className={currentPage === number + 1 && 'active'}>
                <p>
                  {number + 1}
                </p>
              </button>
              ))}
            </div>
            <button className='arrow-button' onClick={goToNextPage} disabled={indexOfLastProduct >= filteredProducts?.length}>
              <p>
                Nästa
              </p>
              <img src={arrowRight} alt="Arrow right" />
            </button>
          </div>
        </div>
    </div>
    :
    <FootballSpinner />
    }
    </>
  )
}
