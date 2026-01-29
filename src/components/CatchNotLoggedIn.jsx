import Button from './Button.jsx'
import logo from '../img/fairplay-logo.svg'

export default function CatchNotLoggedIn({ setOpenLogin }) {
  return (
    <div className="catch-login-wrapper">
      <img src={logo} alt="Fairplay logo" />
      <h3>
        Du verkar inte vara inloggad
      </h3>
      <Button
        name={'Logga in'}
        color={'#274F3E'}
        hasBorder={true}
        borderColor={'#274F3E'}
        action={() => setOpenLogin(true)}
        classList={'login-button clash-font'}
      />
    </div>
  )
}
