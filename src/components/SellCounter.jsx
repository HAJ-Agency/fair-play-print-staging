import { useState, useEffect } from 'react'

import Button from './Button.jsx'
import Cookies from 'js-cookie'

export default function SellCounter({ model, customerData, customer, setPage, stats, setStats, amount, setAmount, isAdmin }) {
  const [id, setId] = useState('')
  const [updateGoal, setUpdateGoal] = useState('')
  const [data, setData] = useState(null)

  const url = import.meta.env.VITE_COUNTER_URL
  const siteUrl = import.meta.env.VITE_SITE_URL

  const token = Cookies.get('_access_token')
  
  useEffect(() => {
    if(!customerData) return
    const tempId = customer?.data.customer.id
    setId(tempId)
  }, [customerData])

  const getSellGoal = (value) => {
    if(!value) return
    if(isNaN(value)) return

    setUpdateGoal(value)
    const parsed = parseInt(value)

    switch (model[0]?.node.value) {
      case "standard":
        setAmount(parsed * 4);
        break;
      case "provision":
          setAmount(parsed * 3)
        break;
      case "paket":
          setAmount(parsed * 2)
        break;
      default:
        break;
    }
  }

  useEffect(() => {
    if(isAdmin) return
    getSellGoal(stats.goal)
  }, [stats])

  const updateSellgoal = async () => {
    await fetch(`${siteUrl}/${url}`, {
        method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token
      },
      body: JSON.stringify({
        ownerId: id,
        sellGoal: updateGoal
      }) 
    })
    .then(response => {
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json(); 
    })
    .then(data => {
      setData(data)
    })
    .catch(error => {
      console.error(error);
    });
  }
  useEffect(() => {
    if(!data) return
    const tempStat = data.updatedGoal.metafieldsSet.metafields[0].value
    setStats({...stats, goal: tempStat})
    setPage('statistics')
  }, [data])

  return (
    <div className='sell-counter'>
      <input placeholder={isAdmin ? 'goal' : stats.goal} type="text" onChange={(e) => getSellGoal(e.target.value)} />
      <p>
        {`För att nå ert försäljningsmål behöver ni sälja för: ${amount > 8 ? amount : 0} kr`}
      </p>
      <Button
        name={'SPARA FÖRSÄLJNINGSMÅL'}
        bgColor={'#00B266'}
        action={updateSellgoal}
      />
    </div>
  )
}
