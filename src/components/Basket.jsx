import { useEffect, useState, useCallback } from 'react'
import { storeFront, createCorrectDecimal } from '../helpers/functions.jsx'
import { Link } from 'react-router-dom'

import cross from '../img/cross.svg'
import searchglass from '../img/searchglass.svg'
import BasketItem from './BasketItem.jsx'
import PickTeam from './PickTeam.jsx'
import Button from './Button.jsx'
import ConfirmPrintessProduct from './ConfirmPrintessProduct.jsx'
import Cookies from 'js-cookie'

export default function Basket({ setOpenBasket, cart, setCart, cartId, updatedCart, setUpdatedCart, totalAmount, setTotalAmount, currency, isPickTeam, setIsPickTeam, team, setTeam, teams, setTeams, productsForGettingFrames, hasEditorBeenClosed }) {
  const [checkoutURL, setCheckoutURL] = useState('')
  const [supportTeam, setSupportTeam] = useState('')
  const [supportSeller, setSupportSeller] = useState('')
  const [noTeamSupported, setNoTeamSupported] = useState(false)
  const [supportedSellerName, setSupportedSellerName] = useState(null)
  const [kickbackValue, setKickbackValue] = useState(null)
  const [cartHasPrintess, setCartHasPrintess] = useState(false)
  const [customerApproved, setCustomerApproved] = useState(false)
  const [approvalError, setApprovalError] = useState(false)

  //!TODO VAD ÄR DESSA????
  const url = import.meta.env.VITE_ALL_TEAMS
  const customerUrl = import.meta.env.VITE_CUSTOMER_URL
  const siteUrl = import.meta.env.VITE_SITE_URL

  const posterCookie = Cookies.get('_editor_been_closed_type')

  const setIsFromBasketCookie = () => {
    Cookies.remove('_is_from_basket')
    Cookies.set('_is_from_basket', 'basket')
  }

  const getTeamInformation = async (tag) => {
    await fetch(`${siteUrl}/${customerUrl}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({tag}) 
    })
    .then(response => {
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json(); 
    })
    .then(data => {
      const tempTeam = data.customerMetafields.filter((field) => field.key === 'teamName')[0].value
      setTeam(tempTeam)
    })
    .catch(error => {
      console.error(error)
    });
  }

  const checkIfPrintess = () => {
    const tempCheck = updatedCart.filter((curr) => curr.node.merchandise.product.tags.includes('skapa-sjalv'))
    if(tempCheck.length) {
      setCartHasPrintess(true)
    } else {
      setCartHasPrintess(false)
    }
  }

  useEffect(() => {
    if(!updatedCart) return
    checkIfPrintess()
  }, [updatedCart])

  // const getTeams = useCallback(async (query) => {

  //   await fetch(`${siteUrl}${url}`, {
  //     method: 'POST',
  //     headers: {
  //       'Content-Type': 'application/json'
  //     },
  //     body: JSON.stringify({ query }) 
  //   })
  //   .then(response => {
  //     if (!response.ok) {
  //       console.log(response);
  //       throw new Error('Network response was not ok');
  //     }
  //     return response.json(); 
  //   })
  //   .then(data => {
  //     setTeams(data)
  //   })
  //   .catch(error => {
  //     console.error(error);
  //   });
  // }, [siteUrl, url, setTeams])

  const updateCartNote = `mutation cartNoteUpdate($cartId: ID!, $note: String!) {
    cartNoteUpdate(cartId: $cartId, note: $note) {
      cart {
        updatedAt
        note
      }
      userErrors {
        field
        message
      }
    }
  }`

  const getTheCheckout = async () => {
    const approvedNote = 'Kund har godkänt villkor för Skapa själv produkter'

    const noteInput = {
      cartId: cartId,
      note: `${supportTeam}/${supportSeller}/${(cartHasPrintess && customerApproved) ? approvedNote : ''}`
    }

    const addedNote = await storeFront(updateCartNote, noteInput)

    const getCheckoutURL = `query checkoutURL {
      cart(id: "${cartId}") {
        checkoutUrl
      }
    }`

    const response = await storeFront(getCheckoutURL)

    if(!response) return
    setCheckoutURL(response.data.cart.checkoutUrl)
  }

  const removeTeam = () => {
    setSupportTeam('')
    setSupportSeller('')
    setSupportedSellerName('')
    setCheckoutURL('')
    setTeam('')
    Cookies.remove('_fairplay_support_team')
    Cookies.remove('_fairplay_support_team_name')
    Cookies.remove('_fairplay_support_seller_name')
    Cookies.remove('_fairplay_seller')
  }

  const clearShop = () => {
    if(!checkoutURL) {
      if(noTeamSupported) {
        setNoTeamSupported(true)
      }
      if(cartHasPrintess && !customerApproved) {
        setApprovalError(true)
      }
    } else {
      setSupportTeam('')
      setCheckoutURL('')
      setTeam('')
      Cookies.remove('_fairplay_support_team')
      Cookies.remove('_fairplay_support_team_name')
      Cookies.remove('_fairplay_seller')
      setOpenBasket(false)
    }
  }

  const closeBasket = () => {
    Cookies.remove('_fairplay_save_edit_token')
    Cookies.remove('_fairplay_has_editor_been_closed')
    setOpenBasket(false)
  }

  const getTeamName = () => {
    const cookie = Cookies.get('_fairplay_support_team_name')
    if(!cookie && supportTeam) {
      getTeamInformation(supportTeam)
    } else {
      setTeam(cookie)   
    }
  }

  const getSupportedSeller = () => {
    const supportedName = Cookies.get('_fairplay_support_seller_name')
    setSupportedSellerName(supportedName)
  }

  // useEffect(() => {
  //   getTeams()
  // }, [getTeams])

  useEffect(() => {
    const cookie = Cookies.get('_fairplay_support_team')
    if(!cookie) return 
    setSupportTeam(cookie)
  }, [team])

  useEffect(() => {
    const cookie = Cookies.get('_fairplay_seller')
    if(!cookie) return 
    setSupportSeller(cookie)
  }, [])

  useEffect(() => {
    if(!supportTeam) return
    setNoTeamSupported(false)
    if(cartHasPrintess && !customerApproved) {
      setApprovalError(true)
    } else {
      getTheCheckout()
    }
  }, [updatedCart, supportTeam, customerApproved])

  useEffect(() => {
    getTeamName()
  }, [supportTeam])

  useEffect(() => {
    getSupportedSeller()
  }, [])

  useEffect(() => {
    setIsFromBasketCookie()
  }, [])

  return ( 
    <div className='basket-wrapper'>
      <div onClick={closeBasket} className="backdrop">
      {(hasEditorBeenClosed && hasEditorBeenClosed === "closed" && posterCookie === 'poster') &&
        <div className='modal-for-frame-picker'>
          <h3 className='clash-font'>
            Du har precis lagt till en skapa själv poster i varukorgen!
          </h3>
          <p>
            Ramar ingår <strong>ej</strong> och behöver köpas separat. Du hittar dina tillagda ramar i varukorgen.
          </p>
          <p>
            Välj en ram till din poster <Link to="/products/ramar/all">här</Link>!
          </p>
          <p className='close' onClick={closeBasket}>
            Stäng
          </p>
        </div>
      }
      </div>
      <div className="basket">
      {(hasEditorBeenClosed && hasEditorBeenClosed === "closed" && posterCookie === 'poster') &&
        <div className='modal-for-frame-picker-mobile'>
          <h3 className='clash-font'>
            Du har precis lagt till en skapa själv poster i varukorgen!
          </h3>
          <p>
            Ramar ingår <strong>ej</strong> och behöver köpas separat. Du hittar dina tillagda ramar i varukorgen.
          </p>
          <p>
            Välj en ram till din poster <Link onClick={closeBasket} to="/products/ramar/all">här</Link>!
          </p>
          <p className='close' onClick={closeBasket}>
            Stäng
          </p>
        </div>
      }
        <div className='top-wrapper'>
          <h3 className="clash-font">
            Varukorg
          </h3>
          <button onClick={closeBasket}>
            <img src={cross} alt="Close basket" />
          </button>
        </div>
        {(cartId !== undefined) && (cart !== undefined && updatedCart?.length) 
        ?
        <BasketItem 
          cart={cart} 
          setCart={setCart} 
          cartId={cartId}
          totalAmount={totalAmount}
          setTotalAmount={setTotalAmount}
          updatedCart={updatedCart}
          setUpdatedCart={setUpdatedCart}
          setOpenBasket={setOpenBasket}
          productsForGettingFrames={productsForGettingFrames}
          setKickbackValue={setKickbackValue}
        />
        :
        <div className='empty'>
          <p className='clash-font'>Här var det tomt!</p>
          <Button
            name={'BÖRJA HANDLA'}
            color={'#274F3E'}
            hasBorder={true}
            borderColor={'#274F3E'}
            hoverColor={'rgba(39, 79, 62, .1)'}
            link={'/products/kategorier/skapa-sjalv-alla'}
            action={() => setOpenBasket(false)}
          />
        </div>
        }
        {updatedCart?.length ?
          <div className='total-wrapper'>
            <p className='clash-font'>
              Totalt
            </p>
            <p className='clash-font'>
            {cartId !== undefined && createCorrectDecimal(totalAmount)} {' '}
            {cartId !== undefined && currency}
            </p>
          </div>
          :
          ''
        }
        {(cartId !== undefined) && (cart !== undefined && updatedCart?.length) ? 
        <div className='support-team-wrapper-basket'>
            <div className='keep-shopping-btn'>
              <Button
                name={'Fortsätt handla'}
                color={'#274F3E'}
                hasBorder={true}
                borderColor={'#274F3E'}
                link={'products/posters/skapa-sjalv'}
                action={() => setOpenBasket(false)}
              />
            </div>
            {supportTeam &&
              <>
                <h3 className='clash-font'>
                Vid genomfört köp bidrar du med <strong>{kickbackValue ? Math.ceil(kickbackValue) : 0} SEK</strong> till svenskt föreningsliv.
                </h3>
                <h4 className='clash-font'>
                  Du har valt att stötta: <strong>{team}</strong>
                </h4>
              </>
            }
            {!supportTeam ? 
              <>
                <p className='clash-font'>
                  Du stöttar just nu inget lag med ditt köp, välj ditt favoritlag genom att klicka på <strong>sökrutan nedan</strong>.
                </p>
                <Button
                  name={'Sök och välj ett lag'}
                  icon={searchglass}
                  color={'rgba(39, 79, 62, 0.5)'}
                  hasBorder={true}
                  borderColor={'rgba(39, 79, 62, 0.5)'}
                  action={() => setIsPickTeam(true)}
                  classList={'thin'}
                />
              </>
              :
              <div className='buttons-wrapper'>
              <Button
                name={'Ändra lag'}
                color={'#274F3E'}
                classList={'change-team clash-font'}
                action={() => setIsPickTeam(true)}
              />
              <Button
                name={'Rensa'}
                color={'#274F3E'}
                classList={'change-team clash-font'}
                action={removeTeam}
              />
            </div>
            }
          {/* {supportedSellerName ? 
            <div className='seller-support'>
              <p className='clash-font'>
                Du stöttar även <strong>{supportedSellerName}</strong> med ditt köp idag!
              </p>
            </div>
            :
            <div className='seller-support'>
              <p className='clash-font'>
                Du stöttar <strong>ingen</strong> specifik säljare med ditt köp idag.
              </p>
            </div>
          } */}
          </div>
          :
          ''
        }
        {isPickTeam && 
          <div className="pick-team-modal-wrapper">
            <div className="pick-team-modal">
              <div className="heading-close">
                <h3 className="clash-font">
                  Välj ett lag att stödja
                </h3>
                <button onClick={() => setIsPickTeam(false)}>
                  <img src={cross} alt="Close modal" />
                </button>
              </div>
              <PickTeam teams={teams} setTeams={setTeams} team={team} setTeam={setTeam} setIsPickTeam={setIsPickTeam} />
            </div>
          </div>
        }
        <>
        {noTeamSupported &&
          <p className='no-team-support clash-font'>
            Välj ett lag att stötta innan du går vidare till kassan!
          </p>
        }
        {cartHasPrintess &&
          <ConfirmPrintessProduct setCustomerApproved={setCustomerApproved} customerApproved={customerApproved} approvalError={approvalError} setApprovalError={setApprovalError} />
        }
        {updatedCart?.length ?
          <Button 
            name={'TILL KASSAN'}
            bgColor={'#00B266'}
            classList={'max-width'}
            link={checkoutURL ? checkoutURL : '/products/posters/skapa-sjalv'}
            action={clearShop}
          />
        :
        ''
        }
        </>
      </div>
    </div>
  )
}
