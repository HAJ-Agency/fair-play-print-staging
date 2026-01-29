import Counter from './Counter.jsx'
import trashcan from '../img/trashcan.svg'
import Cookies from 'js-cookie'
import Button from './Button.jsx'

import { storeFront, getId, createCorrectDecimal } from '../helpers/functions.jsx'
import { removeItem } from '../helpers/queries.jsx'
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'

export default function BasketItem({ cartId, totalAmount, setTotalAmount, updatedCart, setUpdatedCart, setOpenBasket, productsForGettingFrames, setKickbackValue }) {
  const [openModal, setOpenModal] = useState(false)
  const [frames, setFrames] = useState(null)
  const [modalIndex, setModalIndex] = useState(null)
  const [isQuantityUpdated, setIsQuantityUpdated] = useState(false)
  const [removedAmount, setRemovedAmount] = useState(null)

  const filterOutFrames = () => {
    const tempFrames = productsForGettingFrames.filter((product) => product.node.tags.includes('ramar'))
    setFrames(tempFrames)
  }

  const onLinkClick = (index) => {
    setModalIndex(index)
    setOpenModal(!openModal)
  }

  const removeCartItem = async (item, key) => {
    const input = `{
      "cartId": "${cartId}",
      "lineIds": [
        "${item.node.id}"
      ]
    }`

    const response = await storeFront(removeItem, input)
    if (response) {
      setUpdatedCart(response.data.cartLinesRemove.cart.lines.edges)
      setTotalAmount(response.data.cartLinesRemove.cart.cost.subtotalAmount.amount)
      setRemovedAmount(response.data.cartLinesRemove.cart.lines.edges[key].node.quantity)
    }
    Cookies.remove('_fairplay_edit_img')
    Cookies.remove('_fairplay_edit_variant_id')
    Cookies.remove('_fairplay_save_edit_token')
  }

  const updateSaveToken = (token, variant) => {
    Cookies.set('_fairplay_save_edit_token', token)
    Cookies.set('_fairplay_edit_variant_id', variant)
    setOpenBasket(false)
  }

  useEffect(() => {
    if(!productsForGettingFrames) return
    filterOutFrames()
  }, [productsForGettingFrames])

  const getSupportValue = () => {
    let supportValues = []
    updatedCart.map((item, index) => {
      let sum
      const price = item.node.merchandise.price.amount
      if(item.node.merchandise.product.metafield) {
        const kickback = JSON.parse(item.node.merchandise.product.metafield.value)
        const quantity = item.node.quantity
        sum = Number(price) * Number('0.' + kickback[0])
        if(quantity > 1) {
          sum = sum * quantity
        }
        supportValues.push(sum)
      }
    })
    const tempKickbackValue = supportValues.reduce((a, b) => a + b, 0)
    setKickbackValue(tempKickbackValue)
  }

  useEffect(() => {
    getSupportValue()
  }, [updatedCart, totalAmount])


  return (
    <div className='basket-item-wrapper'>
      {updatedCart?.map((product, key) => (
        <div className='basket-item' key={key}>
          <Link onClick={() => updateSaveToken(product.node.attributes[0]?.value, product.node.merchandise.id)} to={(product.node.attributes.length && product.node.attributes[0].value !== '0') ? `/editor/${getId(product.node.merchandise.product.id)}/${product.node.attributes[0]?.value}` : `/product/${getId(product.node.merchandise.product.id)}`}>
          <img src={(product.node.attributes.length && product.node.attributes[0].value !== '0') ? product.node.attributes[1]?.value : product.node.merchandise.product.images.edges[0].node.url} alt="Product in basket" />
          </Link>
          <div className='item-wrapper'>
            <div className='item'>
              <h4 title={product.node.merchandise.product.title} className='clash-font'>
                {product.node.merchandise.product.title}
              </h4>
              <button className='trash-btn'>
                <img onClick={() => removeCartItem(product, key)} src={trashcan} alt="Delete cart item" />
              </button>
            </div>
            {!product.node.merchandise.product.tags.includes('julkit') && 
              <p>
                {(product.node.merchandise.product.tags.includes('posters') || product.node.merchandise.product.tags.includes('ramar') || product.node.merchandise.product.tags.includes('canvas')) ? product.node.merchandise.title + ' cm' : product.node.merchandise.title}
              </p>
            }
            {product.node.merchandise.product.tags.includes('skapa-sjalv') &&
              <div className='small-buttons-wrapper'>
                <Button
                  link={`/editor/${getId(product.node.merchandise.product.id)}/new`}
                  name={'+ Lägg till variant'}
                  color={'#274F3E'}
                  hasBorder={true}
                  borderColor={'#274F3E'}
                  classList={'small-button'}
                /> 
                {product.node.merchandise.product.tags.includes('posters') &&
                  <div className='frame-button-picker-wrapper'>
                  <button onClick={() => onLinkClick(key)} className={(key === modalIndex && openModal) ? 'small-button active' : 'small-button'}>
                    <p>
                      + Köp till en ram
                    </p>
                  </button>
                  {(openModal && key === modalIndex) &&
                    <div className='frame-picker-wrapper'>
                    {frames.map((frame) => (
                      <Link onClick={() => setOpenBasket(false)} to={`/product/${getId(frame.node.id)}`}>
                        <p>
                          {frame.node.title}
                        </p>
                      </Link>
                    ))}
                    </div>
                  }
                  </div>
                }
              </div>
            }
            <Counter 
              singleProduct={product} 
              cartId={cartId} 
              updatedCart={updatedCart}
              setUpdatedCart={setUpdatedCart} 
              setTotalAmount={setTotalAmount}
              isQuantityUpdated={isQuantityUpdated}
              setIsQuantityUpdated={setIsQuantityUpdated}
              index={key}
              removedAmount={removedAmount}
            />
            <h4 className='clash-font'>
            {createCorrectDecimal(product.node.merchandise.price.amount)} {product.node.merchandise.product.variants.edges[0].node.price.currencyCode}
            </h4>
          </div>
        </div>
      ))}
    </div>
  )
}
