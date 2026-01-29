import { useEffect, useState } from 'react'
import { storeFront } from '../helpers/functions.jsx'
import { getLoginToken, resetPasswordMutation } from '../helpers/queries.jsx'
import { Link } from 'react-router-dom'

import Cookies from 'js-cookie'
import cross from '../img/cross.svg'
import Button from './Button.jsx'

export default function Login({ setOpenLogin, setIsAuth }) {
  const [loginValues, setLoginValues] = useState({ email: '', password: ''})
  const [error, setError] = useState(false)
  const [token, setToken] = useState('')
  const [emptyEmail, setEmptyEmail] = useState(false)
  const [isPasswordReset, setIsPasswordReset] = useState(false)
  const [wrongCredentials, setWrongCredentials] = useState(false)

  const setLogin = (field, value) => {
    setError(false)
    setLoginValues({...loginValues, [field]: value})
  }

  const input = `{
    "input": {
      "email": "${loginValues.email}",
      "password": "${loginValues.password}"
    }
  }`

  const standardLogin = async () => {
    if(loginValues.email !== '' && loginValues.password !== '') {
      const data = await storeFront(getLoginToken, input)
      setError(false)
      if(!data.data.customerAccessTokenCreate.customerAccessToken) {
        setWrongCredentials(true)
      } else {
        const isToken = Cookies.get('_access_token')
   
        if(!isToken) {
          Cookies.set('_access_token', data.data.customerAccessTokenCreate.customerAccessToken.accessToken, { secure: true })
          setToken(data.data.customerAccessTokenCreate.customerAccessToken.accessToken)
          setIsAuth(true)
          setWrongCredentials(false)
        } 
      }
    } else {
      setError(true)
    }
  } 

  useEffect(() => {
    if(!token) return 
    getCustomer()
  }, [token])

  const getCustomerQuery = `query {
    customer(customerAccessToken: "${token}") {
      email
      firstName
      lastName
      phone
      id
      tags
    }
  }`

  const getCustomer = async () => {
    const data = await storeFront(getCustomerQuery)
    if(data) {
      setOpenLogin(false)
      if(data.data.customer.tags.includes('association')) {
        window.location.href = '/association'
        Cookies.set('_account_type', 'association')
        const tempTagArray = data.data.customer.tags
        const tempTag = tempTagArray.filter((tag) => tag !== 'association')
        Cookies.set('_association_tag', tempTag[0])
        Cookies.set('_fairplay_customer_id', data.data.customer.id)
      } else {
        window.location.href = '/admin'
        Cookies.set('_account_type', 'team')
      }
    }
  }

  const resetPassword = async () => {
    if(!loginValues.email) {
      setEmptyEmail(true)
    } else {
      setEmptyEmail(false)
    
      const email = `{
          "email": "${loginValues.email}"
      }`
    const data = await storeFront(resetPasswordMutation, email)
    if(!data) return
    setIsPasswordReset(true)
    }
  }


  return (
    <div className='login-wrapper'>
      <div onClick={() => setOpenLogin(false)} className="backdrop" />
      <div className="login">
        <div className='top-wrapper'>
          <h3 className="clash-font">
            Logga in
          </h3>
          <button onClick={() => setOpenLogin(false)}>
            <img src={cross} alt="Close login" />
          </button>
        </div>
        <div className='bottom-wrapper'>
          <div className='input-div'>
            <label htmlFor="email">
              E-postadress
            </label>
            <input onChange={(e) => setLogin('email', e.target.value)} name='email' placeholder='Din e-postadress' type="text" />
          </div>
          <div className='input-div'>
            <label htmlFor="password">
              Lösenord
            </label>
            <input onChange={(e) => setLogin('password', e.target.value)} name='password' type="password" />
          </div>
          {error && <p className='error'>Fyll i både e-post och lösenord.</p> }
          {wrongCredentials && <p className='error'>Ogiltigt användarnamn eller lösenord. Kontrollera dina uppgifter och försök igen.</p>}
          {isPasswordReset ?
            <p className='clash-font'>
              En länk för att återställa ditt lösenord har skickats till din e-postadress.
            </p>
            :
            <Button 
              name={'Glömt lösenord'}
              color={'#FF6108'}
              action={resetPassword}
              classList={'orange-text padding-0'}
            />
          }
          {emptyEmail &&
            <p className='error'>
              E-postadress saknas i fältet
            </p>
          }
          <Button
            name={'LOGGA IN'}
            bgColor={'#00B266'}
            classList={'max-width'}
            action={standardLogin}
          />
          <p>Har du inget konto? <Link onClick={() => setOpenLogin(false)} className='orange-text' to="/start-selling">Registrera dig</Link></p>
        </div>
      </div>
    </div>
  )
}
