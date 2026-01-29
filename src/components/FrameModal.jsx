import { useEffect, useState } from 'react'
import { storeFront, createCorrectDecimal } from "../helpers/functions.jsx"
import { createCart, addCartItem, framesForFrameModals, frameModalHtmlContent } from "../helpers/queries.jsx"

import cross from '../img/cross.svg'
import basket from '../img/white-basket.svg'
import Cookies from 'js-cookie'
import Button from '../components/Button.jsx'

export default function FrameModal({ product, products, size, setOpenModal, setCart, setUpdatedCart, setTotalAmount, setCurrency, setOpenBasket, variantId, cartId, setCartId }) {

  const [isChosen, setIsChosen] = useState('Ingen ram vald')
  const [frames, setFrames] = useState(null)
  const [frameVariantId, setFrameVariantId] = useState('')
  const [toggle, setToggle] = useState(false)
  const [price, setPrice] = useState(null)
  const [frameImages, setFrameImages] = useState(null)
  const [frameHtml, setFrameHtml] = useState(null)

  const getFrameImages = async () => {
    const data = await storeFront(framesForFrameModals)
    if(!data) return
    const tempFrameImages = data.data.metaobjects.edges
    setFrameImages(tempFrameImages)
  }

  const getFrameModalHtml = async () => {
    const data = await storeFront(frameModalHtmlContent)
    if(!data) return
    setFrameHtml(data.data.article.contentHtml)
  }

  const filtered = products?.filter((product) => product.node.tags.includes('ramar'))

  const filterOnSize = (frame) => {
    if(!frame) return

    const parts = size.split('x')

    const reversedParts = parts.reverse()

    const reversedSize = reversedParts.join('x')

    const filtered = frame.node.variants.edges.filter((curr) => curr.node.selectedOptions[0].value.includes(size) || curr.node.selectedOptions[0].value.includes(reversedSize))
    if(filtered?.length) {
      const variantId = filtered[0].node.id
      setPrice(filtered[0]?.node.price.amount)
      setFrameVariantId(variantId)
    } else {
      console.error('Storleken matchar inte med postern')
    }
  }

  const setDefaultFrame = () => {
    const tempFrame = frames[0]?.node.variants.edges.filter((edge) => edge.node.selectedOptions[0].value.includes(size))
    setPrice(tempFrame[0]?.node.price.amount)
  }

  const addItemToCart = async () => {
    if(cartId !== undefined) {
      const input = `{
        "cartId": "${cartId}",
        "lines": [
          {
            "merchandiseId": "${variantId}",
            "quantity": 1
          }
          ${frameVariantId !== "" ? 
            `,
          {
            "merchandiseId": "${frameVariantId}",
            "quantity": 1
          }` 
          : ''}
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
    setOpenModal(false)
  }

  const createNewCart = async () => {
    const input = `{
      "cartInput": {
        "lines": [
          {
            "quantity": 1,
            "merchandiseId": "${variantId}"
          }
          ${frameVariantId !== "" ? 
          `,
          {
            "merchandiseId": "${frameVariantId}",
            "quantity": 1
          }` 
          : ''}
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
    setFrames(filtered)
  }, [])

  useEffect(() => {
    if(frameVariantId === '' && toggle) {
      addItemToCart()
    }
  }, [frameVariantId, toggle])

  useEffect(() => {
    if(!frames) return
    setDefaultFrame()
  }, [frames])

  useEffect(() => {
    getFrameImages()
    getFrameModalHtml()
  }, [])

  return (
    <div className="frame-modal-wrapper">
      <div className="frame-modal">
        <div className='heading-and-close'>
          <h3 className='clash-font'>
            Välj ram till din poster
          </h3>
          <button onClick={() => setOpenModal(false)}>
            <img src={cross} alt="Close modal" />
          </button>
        </div>
        <div className='main-wrapper'>
         <img src={product?.node.images.edges[0].node.url} alt="Product image" />
         <div className='frames-list'>
          {frames?.map((frame, key) => (
            <button onClick={() => {setIsChosen(frame.node.title); filterOnSize(frame)}} className='frame-item' key={key}>
              <img src={frameImages?.filter((img) => img.node.fields[0].value === frame.node.title.toLowerCase())[0]?.node.fields[1].reference.image.url} alt="Frame image" />
              <p className={isChosen === frame.node.title && 'active'} >{frame.node.title}</p>
            </button>
          ))}
          <button onClick={() => setIsChosen('Ingen ram vald')} className='frame-item'>
            <p>Ingen ram</p>
          </button>
         </div>
         <div className='info-list'>
          <div className='what-frame'>
            <h3>
              {isChosen !== '' ? isChosen : frames !== null ? frames[0]?.node.title : ''}
            </h3>
            <p>
              {isChosen === 'Ingen ram vald' ? '' : size}
            </p>
            {isChosen === 'Ingen ram vald' ? '' 
            :
             <p>{price ? createCorrectDecimal(price) : 0} kr</p>
            }
          </div>
          <div className='frame-text-content' dangerouslySetInnerHTML={{ __html: frameHtml}}>
          </div>
          <div className='buttons-wrapper'>
            {isChosen === 'Ingen ram vald' ? '' 
              : 
              <Button 
                name={'LÄGG I VARUKORG MED RAM'}
                bgColor={'#00B266'}
                icon={basket}
                classList={'max-width'}
                action={addItemToCart}
              />
            }
            {isChosen !== 'Ingen ram vald' ? '' : 
                <Button
                name={'FORTSÄTT UTAN RAM'}
                color={'#274F3E'}
                action={() => {setFrameVariantId(''); setToggle(true)}}
              />
            }
          </div>
         </div>
        </div>
      </div>
    </div>
  )
}
