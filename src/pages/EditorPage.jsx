import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom"
import { storeFront } from "../helpers/functions.jsx";
import { addCartItem, updateQuantity, createCart } from "../helpers/queries.jsx";

import Cookies from 'js-cookie'
import ConfirmPrintessProduct from "../components/ConfirmPrintessProduct.jsx";

export default function EditorPage({ products, setIsEditorOpen, cartId, setCartId, setCart, updatedCart, setUpdatedCart, setTotalAmount, setCurrency }) {
  const [template, setTemplate] = useState(null)
  const [variantId, setVariantId] = useState('')
  const [saveToken, setSaveToken] = useState(null)
  const [isProductPoster, setIsProductPoster] = useState(false)
  const [isTeamCookie, setIsTeamCookie] = useState(false)
  const [callbackURL, setCallbackURL] = useState(null)

  const printessToken = import.meta.env.VITE_PRINTESS_TOKEN

  const supportTeamCookie = Cookies.get('_fairplay_support_team')

  const iframeRef = useRef(null);

  const { id, from } = useParams()

  const single = products?.filter((product) => product.node.id === `gid://shopify/Product/${id}`)
  
  const cartSingle = updatedCart?.filter((product) => product.node.attributes[0]?.value === from)
  
  useEffect(() => {
    if(!cartSingle) return

    if(from === 'new') {
      setSaveToken(null)
    } else {
      setSaveToken(cartSingle[0]?.node.attributes[0]?.value)
    }
  }, [cartSingle])
  
  useEffect(() => {
    if(!single) return

    setIsEditorOpen(true)
    setVariantId(single[0]?.node.variants.edges[0].node.id)

    setTemplate(single[0]?.node.metafields[0].value)
  }, [single])


  const checkIsTeamCookie = () => {
    let url
    if(!supportTeamCookie) {
      url = '/products/kategorier/skapa-sjalv-alla'
      setCallbackURL(url) 
    } else {
      url = `/team/${supportTeamCookie}`
      setCallbackURL(url)
    }
  }

  useEffect(() => {
    checkIsTeamCookie()
  }, [supportTeamCookie])

  const checkIsEditorOpen = () => {

    const tempLocation = window.location.href
    const cookieWidget = document.querySelector('#CookiebotWidget')
      if(tempLocation.includes('editor')) {
        if(cookieWidget) {
          cookieWidget.style.display = "none"
        }
      } else {
          if(cookieWidget) {
            cookieWidget.style.display = "block"
          }
        }
  }

  useEffect(() => {
    checkIsEditorOpen()
  }, [])

  const addItemToCart = async (token, img, printSize, id) => {
    let tempSize

    if(printSize) {
      tempSize = single[0]?.node.variants.edges.filter((edge) => edge.node.selectedOptions[0].value === printSize)
    } else {
      tempSize = single[0]?.node.variants.edges[0]
    }

    if(id) {
      let input
      if(!cartSingle || !cartSingle.length) {
         input = `{
          "cartId": "${id}",
          "lines": [
              { "attributes": [
              {
                "key": "_saveToken",
                "value": "${token}"
              },
              {
                "key": "_savedImg",
                "value": "${img}"
              },
              {
                "key": "_savedSize",
                "value": "${printSize}"
              }
            ],
              "merchandiseId": "${(variantId && !printSize) ? variantId : tempSize.length ? tempSize[0]?.node.id : variantId}",
              "quantity": 1
            }
          ]
        }`
      } else {
        input = `{
          "cartId": "${id}",
          "lines": [
            {
              "attributes": [
                {
                  "key": "_saveToken",
                  "value": "${token}"
                },
                {
                  "key": "_savedImg",
                  "value": "${img}"
                },
                {
                  "key": "_savedSize",
                  "value": "${printSize}"
                }
              ],
              "id": "${cartSingle[0]?.node.id}",
              "merchandiseId": "${(variantId && !printSize) ? variantId : tempSize.length ? tempSize[0]?.node.id : variantId}",
              "quantity": 1
            }
          ]
        }`
  
      }

      const data = await storeFront((from !== 'new' && cartSingle !== undefined) ? updateQuantity : addCartItem, (from !== 'new' && cartSingle !== undefined) ? input : input)

      if(data) {
        setCart(data.data.cartLinesAdd.cart)
        setUpdatedCart(data.data.cartLinesAdd.cart.lines.edges)
        setTotalAmount(data.data.cartLinesAdd.cart.cost.subtotalAmount.amount)
        setCurrency(data.data.cartLinesAdd.cart.cost.totalAmount.currencyCode)
      }
    } else {
      createNewCart(token, img, printSize)
    }
  }

  const createNewCart = async (token, img, printSize) => {
    let tempSize

    if(printSize) {
      tempSize = single[0]?.node.variants.edges.filter((edge) => edge.node.selectedOptions[0].value === printSize)
    } else {
      tempSize = single[0]?.node.variants.edges[0]
    }

    const input = `{
      "cartInput": {
        "lines": [
          {
            "attributes": [
              {
                "key": "_saveToken",
                "value": "${token}"
              },
              {
                "key": "_savedImg",
                "value": "${img}"
              },
              {
                "key": "_savedSize",
                "value": "${printSize}"
              }
            ],
            "quantity": 1,
            "merchandiseId": "${(variantId && !printSize) ? variantId : tempSize.length ? tempSize[0]?.node.id : variantId}"
          }
        ],
        "buyerIdentity": {
          "email": "example@example.com",
          "countryCode": "CA",
          "deliveryAddressPreferences": {
            "deliveryAddress": {
              "address1": "150 Elgin Street",
              "address2": "8th Floor",
              "city": "Ottawa",
              "province": "Ontario",
              "country": "CA",
              "zip": "K2P 1L4"
            }
          }
        },
        "attributes": {
          "key": "cart_attribute",
          "value": "This is a cart attribute"
        }
      }s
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
      }
    }
  } 

  const updateIsProductPoster = () => {
    if(single[0]?.node.tags.includes('posters')) {
      setIsProductPoster(true)
    } else {
      setIsProductPoster(false)
    }
  }

  useEffect(() => {
    if(!single) return
    updateIsProductPoster()
  }, [single])

  useEffect(() => {
    const iframe = iframeRef.current;

    const loadPrintess = () => {
      if (!iframe) return
      let printSize = cartSingle ? cartSingle[0]?.node.attributes[2].value : single[0].node.variants.edges[0].node.selectedOptions[0].value
      
      const loadedCartId = Cookies.get('_fairplay_cart_id')

      window.addEventListener("message", (event) => {
        switch (event.data.cmd) {
          case "back":
            Cookies.set('_fairplay_edit_img', event.data.thumbnailUrl)
            Cookies.set('_fairplay_edit_variant_id', variantId)
            Cookies.set('_fairplay_save_edit_token', event.data.token)
            window.location.href = callbackURL && callbackURL
            
            break;
          case "basket":
              addItemToCart(event.data.token, event.data.thumbnailUrl, printSize, loadedCartId)
              Cookies.set('_fairplay_edit_img', event.data.thumbnailUrl)
              Cookies.set('_fairplay_edit_variant_id', variantId)
              Cookies.set('_fairplay_save_edit_token', event.data.token)
              Cookies.set('_fairplay_has_editor_been_closed', 'closed')
              Cookies.set('_editor_been_closed_type', isProductPoster ? 'poster' : 'not-poster')
              Cookies.set('_open_frame_modal', 'open')
              setTimeout(() => {
                  window.location.href = callbackURL && callbackURL
              }, 1000);
            break;
            case "formFieldChanged":
              if(event.data.value) {
                let tempSize

                const calendarCardCheck = single[0].node.tags.includes('kalender') || single[0].node.tags.includes('vykort')

                if(calendarCardCheck) {
                  tempSize = event.data.label
                } else {
                  tempSize = event.data.value 
                }
                printSize = tempSize
              }
        }
      });

        iframe.contentWindow.postMessage(
          {
            cmd: "attach",
            properties: {
              templateName: saveToken ? saveToken : template,
              templateVersion: "draft",
              basketId: cartId ? cartId : null,
              token: printessToken,
            },
          },
          "*"
        );
    };

    const handleLoad = () => {
        loadPrintess();
    };
    
    if (iframe) {
      iframe.addEventListener("load", handleLoad);
    }

    return () => {
      if (iframe) {
        iframe.removeEventListener("load", handleLoad);
      }
    };
  }, [template]);

  useEffect(() => {
    const iframe = iframeRef.current

    if (iframe && window.visualViewport) {
      const handleScroll = () => {
        iframe.contentWindow.postMessage(
          {
            cmd: "viewportScroll",
            height: window.visualViewport.height,
            offsetTop: window.visualViewport.offsetTop,
          },
          "*"
        );
      };

      window.visualViewport.addEventListener("scroll", handleScroll);

      return () => {
        window.visualViewport.removeEventListener("scroll", handleScroll);
      };
    }
  }, [iframeRef]);

  return (
    <div className="editor-page">
      <iframe
        id="printess"
        allow="clipboard-read; clipboard-write"
        src="https://editor.printess.com/printess-editor/embed.html#%7B%22imageUrl%22%3A%22https%3A%2F%2Fprintess-prod.s3.eu-central-1.amazonaws.com%2Fuploads%2F541ce4b9024b82a406cf48a53b5f95acd87a05fe%2Fstatic%2FuserLogo%3Fparam%3D18%22%2C%22showAnimation%22%3Atrue%7D"
        ref={iframeRef}
      ></iframe>
    </div>
  );
}
