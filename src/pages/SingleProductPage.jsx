import { useParams } from "react-router-dom"
import { useEffect, useState } from "react"
import { singleProdItems } from "../helpers/constants.jsx"
import { Link } from 'react-router-dom'
import { scrollToTop, storeFront, createCorrectDecimal } from "../helpers/functions.jsx"
import { createCart, addCartItem } from "../helpers/queries.jsx"

import DropDown from "../components/DropDown.jsx"
import Faq from '../components/Faq.jsx'
import Button from "../components/Button.jsx"
import Counter from "../components/Counter.jsx"
import basket from '../img/white-basket.svg'
import wand from '../img/wand-white.svg'
import info from '../img/information.svg'
import SingleSwiper from "../components/SingleSwiper.jsx"
import FootballSpinner from '../components/FootballSpinner.jsx'
import ThumbNav from "../components/ThumbNav.jsx"
import FrameModal from "../components/FrameModal.jsx"

export default function SingleProductPage({ products, cartId, updatedCart, setUpdatedCart, setOpenBasket, setTotalAmount, setCartId, setCart, setCurrency, openModal, setOpenModal }) {

  const { id } = useParams()

  const [singleProduct, setSingleProduct] = useState(null)
  const [index, setIndex] = useState(0)
  const [size, setSize] = useState('')
  const [error, setError] = useState(false)
  const [relatedProducts, setRelatedProducts] = useState(null)
  const [variantId, setVariantId] = useState('')
  const [loading, setLoading] = useState(false)
  const [checkoutData, setCheckoutData] = useState(null)
  const [isHolidayKit, setIsHolidayKit] = useState(null)
  const [quant, setQuant] = useState(1)
  const [isFrame, setIsFrame] = useState(null)
  const [related, setRelated] = useState(null)
  const [isCanvas, setIsCanvas] = useState(null)
  const [isPrintess, setIsPrintess] = useState(null)

  const getId = (input) => {
    const result = input.split("Product/")[1]

    return result
  }

  const checkIsPrintess = () => {
    const tempCheck = singleProduct.node.tags.includes('skapa-sjalv')
    if(tempCheck) {
      setIsPrintess(true)
    } else {
      setIsPrintess(false)
    }
  } 
  
  const checkIsHolidayKit = () => {
    const tempCheck = singleProduct.node.tags.includes('julkit')

    if(tempCheck) {
      setIsHolidayKit(true)
    } else {
      setIsHolidayKit(false)
    }
  } 

  const checkIsCanvas = () => {
    const tempCheck = (singleProduct.node.tags.includes('canvas') && !singleProduct.node.tags.includes('skapa-sjalv'))

    if(tempCheck) {
      setIsCanvas(true)
    } else {
      setIsCanvas(false)
    }
  }

  const checkIfFrame = () => {
    const tempCheck = singleProduct.node.tags.includes('ramar')

    if(tempCheck) {
      setIsFrame(true)
    } else {
      setIsFrame(false)
    }
  }

  const setVariantIDIfHolidayKit = () => {
    const tempId = singleProduct.node.variants.edges[0].node.id
    setVariantId(tempId)
  }

  const single = products?.filter((product) => product.node.id === `gid://shopify/Product/${id}`)

  const initRelatedProducts = () => {
    const tempRelated = singleProduct.node.tags[0]
    setRelated(tempRelated)
  }

  
  const getCheckoutData = () => {
    const metaData = singleProduct?.node.metafields[2]?.value ? singleProduct?.node.metafields[2]?.value : ''
    const description = singleProduct?.node.descriptionHtml ? singleProduct?.node.descriptionHtml : ''
    
    setCheckoutData([
      {
        description: description,
        heading: 'Produktinformation'
      },
      {
        description: metaData,
        heading: 'Leveransinformation'
      }
    ])
  }
  
  const addItemToCart = async () => {
    if(cartId !== undefined) {
      const input = `{
        "cartId": "${cartId}",
        "lines": [
          {
            "merchandiseId": "${variantId}",
            "quantity": ${quant}
          }
        ]
      }`
      const data = await storeFront(addCartItem, input)
      if(data) {
        setCart(data.data.cartLinesAdd.cart)
        setUpdatedCart(data.data.cartLinesAdd.cart.lines.edges)
        setTotalAmount(data.data.cartLinesAdd.cart.cost.subtotalAmount.amount)
        setCurrency(data.data.cartLinesAdd.cart.cost.totalAmount.currencyCode)
        setOpenBasket(true)
      }
    } else {
      createNewCart()
    }
  }
  
  const createNewCart = async () => {
    const input = `{
      "cartInput": {
        "lines": [
          {
            "quantity": ${quant},
            "merchandiseId": "${variantId}"
          }
        ],
        "buyerIdentity": {
          "email": "example@example.com",
          "countryCode": "SE",
          "deliveryAddressPreferences": {
            "deliveryAddress": {
              "address1": "",
              "address2": "",
              "city": "",
              "province": "",
              "country": "SE",
              "zip": ""
            }
          }
        }
      }
    }`
    
    const data = await storeFront(createCart, input)
    if(data) {
      setTotalAmount(data.data.cartCreate.cart.cost.subtotalAmount.amount)
      setCurrency(data.data.cartCreate.cart.cost.totalAmount.currencyCode)
      Cookies.set('_fairplay_cart_id', data.data.cartCreate.cart.id)
      setCartId(Cookies.get('_fairplay_cart_id'))
      if(data.data.cartCreate.cart.lines.edges.length) {
        setCart(data.data.cartCreate.cart)
        setUpdatedCart(data.data.cartCreate.cart.lines.edges)
        setOpenBasket(true)
      }
    }
  } 
  
  useEffect(() => {
    if(!singleProduct) return
    checkIsCanvas()
  }, [singleProduct])

  useEffect(() => {
    if(!singleProduct) return
    checkIsPrintess()
  }, [singleProduct])

  useEffect(() => {
    if(!singleProduct) return
    checkIsHolidayKit()
  }, [singleProduct])
  
  useEffect(() => {
    if(!singleProduct) return
    checkIfFrame()
  }, [singleProduct])
  
  useEffect(() => {
    if(!single) {
      setLoading(false)
    } else {
      setLoading(true)
      } 
  }, [single])

  useEffect(() => {
    if(products !== null && single !== undefined) {
      setSingleProduct(single[0])
    }
  }, [products, single])

  useEffect(() => {
    if(!related) return
    const temptRelatedProducts = products.filter((product) => product.node.tags.includes(related) && product.node.id !== singleProduct.node.id)
    setRelatedProducts(temptRelatedProducts)
  }, [related]);

  useEffect(() => {
    scrollToTop()
  }, [])

  useEffect(() => {
    if(!singleProduct) return
    getCheckoutData()
  }, [singleProduct])
  
  useEffect(() => {
    if(isHolidayKit) {
      setVariantIDIfHolidayKit()
    }
  }, [isHolidayKit])
  
  useEffect(() => {
    if(!singleProduct) return
    initRelatedProducts()
  }, [singleProduct])

  return (
    <div className="single-product-page">
      {loading ? 
        (
          <>
          <div className="max-width-block">
          <div className="swiper-and-product-wrapper">
          <SingleSwiper product={singleProduct} index={index} setIndex={setIndex} />
        <div className="single-product-wrapper">
        <div className="max-width-block thumb-mobile">
          <ThumbNav product={singleProduct} setIndex={setIndex} index={index} />
        </div>
          {isHolidayKit ? 
            <>
              <div className="title-and-price">
                <h1 className="clash-font">
                  {singleProduct?.node.title}
                </h1>
                <h2 className="clash-font">
                  {createCorrectDecimal(singleProduct?.node.variants.edges[0].node.price.amount)}{' '}
                  SEK
                </h2>
              </div>  
              <p className="description">
                {singleProduct?.node.description}
              </p>
              <div className="counter-purchase-wrapper">
                <Counter
                  singleProduct={singleProduct}
                  cartId={cartId}
                  setUpdatedCart={setUpdatedCart}
                  setTotalAmount={setTotalAmount}
                  updatedCart={updatedCart}
                  isHolidayKit={isHolidayKit}
                  quant={quant}
                  setQuant={setQuant}
                />
                <Button 
                  name={'LÄGG I VARUKORG'}
                  bgColor={'#00B266'}
                  icon={basket}
                  action={addItemToCart}
                />
              </div>
            </>
              :
              (isFrame || isCanvas) ?
              <>
              <h1 className="clash-font">
                {singleProduct.node.title}
              </h1>
              <p>
              {singleProduct?.node.metafields[1]?.value ? singleProduct.node.metafields[1]?.value : ''}
              </p>
              <DropDown product={singleProduct} size={size} setSize={setSize} setVariantId={setVariantId} />
              <Faq 
                check={true} 
                data={checkoutData} 
                product={singleProduct} 
              />
              <Button 
                name={'LÄGG I VARUKORG'}
                bgColor={'#00B266'}
                icon={basket}
                action={addItemToCart}
              />
              </>
              :
              (isPrintess) ?
              <>
              <h1 className="clash-font">
                {singleProduct.node.title}
              </h1>
              <p>
              {singleProduct?.node.metafields[1]?.value ? singleProduct.node.metafields[1]?.value : ''}
              </p>
              <Faq 
                check={true} 
                data={checkoutData} 
                product={singleProduct} 
              />
              <Button 
                name={'BÖRJA SKAPA'}
                bgColor={'#00B266'}
                hoverColor={'#11CB7C'}
                link={`/editor/${getId(singleProduct.node.id)}/new`}
                icon={wand}
                classList={'wand-white'}
              />
              </>
              :
            <>
            <h1 className="clash-font">
              {singleProduct?.node.title}
            </h1>
            <div className="price-from">
            <p className="clash-font">
              FRÅN
            </p>
            <h3 className="clash-font">
            {createCorrectDecimal(singleProduct?.node.variants.edges[0].node.price.amount)} {singleProduct?.node.variants.edges[0].node.price.currencyCode}
            </h3>
          </div>
          <p className="general-desc">
            {singleProduct?.node.metafields[1]?.value ? singleProduct.node.metafields[1]?.value : ''}
          </p>
              <h3 className="clash-font">
              Storlekar
            </h3>
            <DropDown product={singleProduct} size={size} setSize={setSize} setVariantId={setVariantId} />
            <div className="pick-frame-wrapper">
              <img src={info} alt="Drop down info image" />
              <p>
                Ramar ingår ej. Välj ram i varukorgen.
              </p>
              {error && 
                <p className="error">
                  Välj en storlek innan du väljer ram
                </p>
              }       
              </div>
          <Faq 
            check={true} 
            data={checkoutData} 
            product={singleProduct} 
          />
          <Button 
            name={'LÄGG I VARUKORG'}
            bgColor={'#00B266'}
            icon={basket}
            classList={'max-width'}
            action={size !== '' ? () => { setOpenModal(true); setError(false) } : () => { setOpenModal(false); setError(true) }}
          />
          </>
    
          }
        </div>
      </div>
      </div>
      <div className="max-width-block thumb-desk">
      <ThumbNav product={singleProduct} setIndex={setIndex} index={index} />
      </div>
      </>
        ) : 
        <div className="loading-wrapper">
          <FootballSpinner />
        </div>
      }
      {openModal &&
        <FrameModal 
          product={singleProduct}
          products={products}
          size={size} 
          setOpenModal={setOpenModal}
          setCart={setCart}
          setUpdatedCart={setUpdatedCart}
          setTotalAmount={setTotalAmount}
          setCurrency={setCurrency}
          setOpenBasket={setOpenBasket}
          variantId={variantId}
          cartId={cartId}
          setCartId={setCartId}
        />
      }
      <div className="divider">
        {singleProdItems.map((item, key) => (
          <div className="divider-item" key={key}>
            <img src={item.img} alt="Single product item" />
            <p>
              {item.title}
            </p>
          </div>
        ))}
      </div>
      <div className="heading-wrapper">
        <h2 className="clash-font">
          Andra köpte även
        </h2>
      </div>
      <div className="max-width-block">
        <div className="related-products-wrapper">
          {relatedProducts?.length ? relatedProducts?.slice(0, 5).map((item, key) => (
            <Link onClick={scrollToTop} to={`/product/${getId(item.node.id)}`} key={key} className="product">
              <div className="image-wrapper">
                <img src={item.node.images.edges[0].node.url} alt="Product image" />
              </div>
              <div className='name-price'>
                  <p className='clash-font'>{item.node.title}</p>
                  <div className='price'>
                    <p className='clash-font small-text'>FRÅN</p>
                    <p className='clash-font'>{createCorrectDecimal(item.node.variants.edges[0].node.price.amount)} {item.node.variants.edges[0].node.price.currencyCode}
                    </p>
                  </div>
              </div>
              <div className='product-info-wrapper'>
                <p className='product-info'>{item.node.description}</p>
              </div>
            </Link>
          )) 
          : 
          <div className="no-related-products">
            <p className="clash-font">Hittade inga relaterade produkter</p> 
          </div>
          }
        </div>
      </div>
      <div className="block">
      </div>
    </div>
  )
}
