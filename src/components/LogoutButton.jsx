import Cookies from 'js-cookie'
import logout from '../img/logout.svg'
import { storeFront } from '../helpers/functions.jsx'
import { deleteLoginAccesstoken } from '../helpers/queries.jsx'

export default function LogoutButton({ setIsAuth }) {

  const removeAccessToken = async () => {
    const accessToken = Cookies.get('_access_token')
    const input = { customerAccessToken: accessToken }
    const data = await storeFront(deleteLoginAccesstoken, input)
    if(!data) return
    logOut()
  }

  const logOut = () => {
    Cookies.remove('_access_token')
    Cookies.remove('_account_type')
    Cookies.remove('_association_tag')
    Cookies.remove('_fairplay_customer_id')
    setIsAuth(false)
    window.location.href = '/'
  }

  return (
    <button onClick={removeAccessToken} className='logout-button-wrapper'>
    <img src={logout} alt="Log out" />
    <p>
      LOGGA UT
    </p>
  </button>
  )
}
