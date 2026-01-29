import { useState } from 'react'

export default function SignUp() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [error, setError] = useState(false)

  const klaviyoPubKey = import.meta.env.VITE_KLAVIYO_PUBLIC_KEY
  const klaviyoListId = import.meta.env.VITE_KLAVIYO_LIST_ID

  const sendEmail = () => {
    if(email !== '' && email.includes('@')) {
      klaviyoRequest(email)
      setSent(true)
      setError(false)
    } else {
      setError(true)
    }
  }

  const klaviyoRequest = async (email) => {
     await fetch(`https://a.klaviyo.com/client/subscriptions/?company_id=${klaviyoPubKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Revision': '2024-07-15'
      },
      body: JSON.stringify({
        "data": {
          "type": "subscription",
          "attributes": {
            "custom_source": "Fairplay footer form",
            "profile": {
              "data": {
                "type": "profile",
                "attributes": {
                  "email": email
                }
              }
            }
          },
          "relationships": {
            "list": {
              "data": {
                "type": "list",
                "id": klaviyoListId
              }
            }
          }
        }
      })
    })
  }

  return (
    <>
    <div className='sign-up'>
      {!sent ? 
      <>
        <input placeholder='Skriv din e-postadress' type="text" onChange={(e) => setEmail(e.target.value)} />
        <button onClick={sendEmail}>
          <p>
            PRENUMERERA
          </p>
        </button>
      </>
      :
      <p className='confirmation'>
        Din email: {email} är nu registrerad!
      </p>
      }
    </div>
          {
            error && 
            <p className='error'>
              Skriv in en giltig emailadress
            </p>
          }
    </>
  )
}
