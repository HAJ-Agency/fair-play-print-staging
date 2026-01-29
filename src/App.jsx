// @see https://github.com/HAJ-Agency/fairplayprint/blob/main/src/App.jsx
import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { storeFront } from './helpers/functions.jsx'
import {
  cartQuery,
  editableProductsQuery,
  initEmptyCart
} from './helpers/queries.jsx'

import AnnouncementBar from './components/AnnouncementBar.jsx'
import Cookies from 'js-cookie'
import Header from './components/Header.jsx'

import Footer from './components/Footer.jsx'
import ContactPage from './pages/ContactPage.jsx'
import ProductPage from './pages/ProductPage.jsx'
import StartPage from './pages/StartPage.jsx'
import HowItWorksPage from './pages/HowItWorksPage.jsx'
import AboutUsPage from './pages/AboutUsPage.jsx'
import SingleProductPage from './pages/SingleProductPage.jsx'
import StartSellingPage from './pages/StartSellingPage.jsx'
import CatchAllPage from './pages/CatchAllPage.jsx'
import EditorPage from './pages/EditorPage.jsx'
import PublicTeamPage from './pages/PublicTeamPage.jsx'
import AdminPage from './pages/AdminPage.jsx'
import AssociationPage from './pages/AssociationPage.jsx'
import SustainabilityPage from './pages/SustainabilityPage.jsx'
import PublicSellerPage from './pages/PublicSellerPage.jsx'
import SupportSellerPage from './pages/SupportSellerPage.jsx'
import HolidayKitPage from './pages/HolidayKitPage.jsx'
import FoundationPage from './pages/FoundationPage.jsx'
import PolicyPage from './pages/PolicyPage.jsx'
import TermsPage from './pages/TermsPage.jsx'

function App () {
  const [cart, setCart] = useState(null)
  const [cartId, setCartId] = useState(Cookies.get('_fairplay_cart_id'))
  const [currency, setCurrency] = useState('')
  const [editableProducts, setEditableProducts] = useState(null)
  const [filter, setFilter] = useState(null)
  const [hasAnnouncement, setHasAnnouncement] = useState(false)
  const [isAuth, setIsAuth] = useState(false)
  const [isEditorOpen, setIsEditorOpen] = useState(false)
  const [isPickTeam, setIsPickTeam] = useState(false)
  const [openBasket, setOpenBasket] = useState(false)
  const [openLogin, setOpenLogin] = useState(false)
  const [openModal, setOpenModal] = useState(false)
  const [products, setProducts] = useState(null)
  const [team, setTeam] = useState('')
  const [teams, setTeams] = useState(null)
  const [totalAmount, setTotalAmount] = useState('')
  const [updatedCart, setUpdatedCart] = useState(null)

  const isToken = Cookies.get('_access_token')

  const createEmptyCart = async () => {
    const data = await storeFront(initEmptyCart)
    setCartId(data.data.cartCreate.cart.id)
    Cookies.set('_fairplay_cart_id', data.data.cartCreate.cart.id)
  }

  const checkIsEditorOpen = () => {
    const tempLocation = window.location.href
    const cookieWidget = document.querySelector('#CookiebotWidget')
    if (tempLocation.includes('editor')) {
      if (cookieWidget) {
        cookieWidget.style.display = 'none'
      }
    } else {
      if (cookieWidget) {
        cookieWidget.style.display = 'block'
      }
    }
  }

  useEffect(() => {
    checkIsEditorOpen()
  }, [])

  useEffect(() => {
    if (isToken) {
      setIsAuth(true)
    } else {
      setIsAuth(false)
    }
    getProducts()
    getEditableProducts()
  }, [isToken])

  const getProducts = async () => {
    let cursor = null
    let hasNextPage = true
    let allProducts = []

    const productsQuery = `
      query($first: Int!, $after: String) {
        products(first: $first, after: $after) {
          pageInfo {
            hasNextPage
            endCursor
          }
          edges {
            node {
              id
              title
              description
              descriptionHtml
              tags
              metafields(identifiers: [
                {namespace: "printess", key: "templateName"},
                {namespace: "custom", key: "top_description"},
                {namespace: "custom", key: "bottom_description"}
              ]) {
                id
                namespace
                key
                value
              }
              images(first: 10) {
                edges {
                  node {
                    id
                    url
                    altText
                  }
                }
              }
              variants(first: 100) {
                edges {
                  node {
                    id
                    price {
                      amount
                      currencyCode
                    }
                    selectedOptions {
                      name
                      value
                    }
                  }
                }
              }
            }
          }
        }
      }
    `
    while (hasNextPage) {
      const variables = {
        first: 50,
        after: cursor
      }

      try {
        const response = await storeFront(productsQuery, variables)
        const { products } = response.data

        const currentPageProducts = products.edges.map(edge => edge)
        allProducts = allProducts.concat(currentPageProducts)

        hasNextPage = products.pageInfo.hasNextPage
        cursor = products.pageInfo.endCursor
      } catch (error) {
        console.error('Error fetching products:', error)
        break
      }
    }

    if (allProducts) {
      setProducts(allProducts)
    }
  }

  const getEditableProducts = async () => {
    const data = await storeFront(editableProductsQuery)

    if (!data) return

    const { edges } = data.data.products

    setEditableProducts(edges)
  }

  useEffect(() => {
    const getCart = async () => {
      const id = `{
        "id": "${cartId}"
      }`
      // console.log(id);
      // {
      //   "id": "gid://shopify/Cart/hWN6GxIi4QjuXS8H3nV5EkEg?key=97e7064bb75ab91be5774543581fcbce"
      // }
      const data = await storeFront(cartQuery, id)

      if (!data.data || (!data.data.cart && !cartId)) {
        createEmptyCart()
      } else if (!data.data.cart && cartId) {
        Cookies.remove('_fairplay_cart_id')
        createEmptyCart()
      } else {
        setCart(data)
        setUpdatedCart(data.data?.cart?.lines.edges)
        setTotalAmount(data.data?.cart.cost.subtotalAmount.amount)
        setCurrency(data.data?.cart.cost.totalAmount.currencyCode)
      }
    }

    getCart()
  }, [cartId])

  return (
    <BrowserRouter>
      <div className='fairplay-app'>
        <AnnouncementBar setHasAnnouncement={setHasAnnouncement} />
        {!isEditorOpen && (
          <Header
            isAuth={isAuth}
            setIsAuth={setIsAuth}
            openLogin={openLogin}
            setOpenLogin={setOpenLogin}
            cart={cart}
            setCart={setCart}
            cartId={cartId}
            updatedCart={updatedCart}
            setUpdatedCart={setUpdatedCart}
            openBasket={openBasket}
            setOpenBasket={setOpenBasket}
            totalAmount={totalAmount}
            setTotalAmount={setTotalAmount}
            currency={currency}
            setCurrency={setCurrency}
            teams={teams}
            setTeams={setTeams}
            team={team}
            setTeam={setTeam}
            isPickTeam={isPickTeam}
            setIsPickTeam={setIsPickTeam}
            openModal={openModal}
            setOpenModal={setOpenModal}
            hasAnnouncement={hasAnnouncement}
            productsForGettingFrames={products}
          />
        )}
        <main>
          <Routes>
            <Route
              path='/'
              element={
                <StartPage
                  products={products}
                  teams={teams}
                  setTeams={setTeams}
                  team={team}
                  setTeam={setTeam}
                  isPickTeam={isPickTeam}
                  setIsPickTeam={setIsPickTeam}
                  filter={filter}
                  setFilter={setFilter}
                  setIsEditorOpen={setIsEditorOpen}
                />
              }
            />
            <Route
              path='team/:teamParam'
              element={
                <PublicTeamPage
                  products={products}
                  setProducts={setProducts}
                  editableProducts={editableProducts}
                  teams={teams}
                  setTeams={setTeams}
                  team={team}
                  setTeam={setTeam}
                  isPickTeam={isPickTeam}
                  setIsPickTeam={setIsPickTeam}
                />
              }
            />
            <Route
              path='products/:urlFilter/:category'
              element={
                <ProductPage
                  products={products}
                  setProducts={setProducts}
                  getProducts={getProducts}
                  editableProducts={editableProducts}
                  setEditableProducts={setEditableProducts}
                  teams={teams}
                  setTeams={setTeams}
                  team={team}
                  setTeam={setTeam}
                  isPickTeam={isPickTeam}
                  setIsPickTeam={setIsPickTeam}
                  filter={filter}
                  setFilter={setFilter}
                  setIsEditorOpen={setIsEditorOpen}
                />
              }
            />

            <Route path='contact' element={<ContactPage />} />
            <Route path='how-it-works/:scroll' element={<HowItWorksPage />} />
            <Route path='about-us' element={<AboutUsPage />} />
            <Route path='start-selling' element={<StartSellingPage />} />
            <Route
              path='editor/:id/:from'
              element={
                <EditorPage
                  products={products}
                  setIsEditorOpen={setIsEditorOpen}
                  cartId={cartId}
                  setCartId={setCartId}
                  setCart={setCart}
                  updatedCart={updatedCart}
                  setUpdatedCart={setUpdatedCart}
                  setTotalAmount={setTotalAmount}
                  setCurrency={setCurrency}
                  setOpenBasket={setOpenBasket}
                />
              }
            />
            <Route path='*' element={<CatchAllPage />} />
            <Route
              path='product/:id'
              element={
                <SingleProductPage
                  products={products}
                  cartId={cartId}
                  setCartId={setCartId}
                  updatedCart={updatedCart}
                  setUpdatedCart={setUpdatedCart}
                  setCart={setCart}
                  setOpenBasket={setOpenBasket}
                  setTotalAmount={setTotalAmount}
                  currency={currency}
                  setCurrency={setCurrency}
                  openModal={openModal}
                  setOpenModal={setOpenModal}
                />
              }
            />

            <Route
              path='admin'
              element={<AdminPage teams={teams} setOpenLogin={setOpenLogin} />}
            />
            <Route
              path='association'
              element={<AssociationPage setOpenLogin={setOpenLogin} />}
            />
            <Route path='sustainability' element={<SustainabilityPage />} />
            <Route path='sellers/:teamParam' element={<PublicSellerPage />} />
            <Route
              path='support/:team/:seller'
              element={<SupportSellerPage />}
            />
            <Route path='kit/:submit' element={<HolidayKitPage />} />
            <Route path='foundation' element={<FoundationPage />} />
            <Route path='policy' element={<PolicyPage />} />
            <Route path='terms' element={<TermsPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
