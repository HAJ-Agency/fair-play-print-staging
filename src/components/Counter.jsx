import { useState, useEffect } from 'react'
import { updateQuantity } from '../helpers/queries.jsx';
import { storeFront } from '../helpers/functions.jsx';

export default function Counter({ singleProduct, cartId, setUpdatedCart, setTotalAmount, isHolidayKit, quant, setQuant, index, updatedCart }) {
  const [amount, setAmount] = useState(singleProduct.node.quantity ? singleProduct.node.quantity : 1)
  const [error, setError] = useState(false)
  const [disabled, setDisabled] = useState(false)

  const updateItemQuantity = async (value) => {
    if(isHolidayKit) {
      setAmount(value > 1 ? value : 1)
      setQuant(value > 1 ? value : 1)
    } else {
      setAmount(value)
    }

    const input = `{
      "cartId": "${cartId}",
      "lines": [
        {
          "attributes": [
            {
              "key": "_saveToken",
              "value": "${(singleProduct.node.attributes?.length) && singleProduct.node.attributes[0].value}"
            },
            {
              "key": "_savedImg",
              "value": "${singleProduct.node.attributes?.length && singleProduct.node.attributes[1].value}"
            }
          ],
          "id": "${singleProduct.node.id}",
          "quantity": ${isHolidayKit ? quant : value}
        }
      ]
    }`


    const frameInput = `{
      "cartId": "${cartId}",
      "lines": [
        {
          "attributes": [],
          "id": "${singleProduct.node.id}",
          "quantity": ${isHolidayKit ? quant : value}
        }
      ]
    }`

    if(!isHolidayKit) {
      let response

      if(singleProduct.node.attributes.length) {
        response = await storeFront(updateQuantity, input)
      } else {
        response = await storeFront(updateQuantity, frameInput)
      }

      if(response) {
        setUpdatedCart(response.data.cartLinesUpdate.cart.lines.edges)
        setAmount(response.data.cartLinesUpdate.cart.lines.edges[index].node.quantity)
        
        if(response.data.cartLinesUpdate.userErrors.length) {
          setError(true)
        } else {
          setError(false)
        }
        setTotalAmount(response.data.cartLinesUpdate.cart.cost.subtotalAmount.amount)
      }
    }
  }

  const handleNoMoreInStock = () => {
    if(error) {
      setAmount(amount - 1)
      setDisabled(true)
    } else {
      setDisabled(false)
    }
  }

  useEffect(() => {
    handleNoMoreInStock()
  }, [error])

  useEffect(() => {
      setAmount(singleProduct.node.quantity)
  }, [updatedCart])

  return (
    <>
    <div className="counter-wrapper">
      <button onClick={() => {
        updateItemQuantity(isHolidayKit ? quant - 1 : amount - 1);
        if (isHolidayKit) {
          setQuant(quant > 1 && quant - 1);
        }}} >
        <p>
          -
        </p>
      </button>
      <div>
        <p>
        {amount}
        </p>
      </div>
      <button disabled={disabled} onClick={() => {
        updateItemQuantity(isHolidayKit ? quant + 1 : amount + 1);
        if (isHolidayKit) {
          setQuant(quant + 1);
        }}}>
        <p>
          +
        </p>
      </button>
    </div>
    {error && <p className='error'>Det finns tyvärr bara {amount} produkter i lager just nu.</p>}
  </>
  );
}
