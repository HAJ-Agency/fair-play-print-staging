import Button from './Button.jsx'
import Cookies from 'js-cookie';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";
import { scrollToTop } from '../helpers/functions.jsx';
import { useEffect, useState } from 'react';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function SellGoals({ setPage, stats, setStats, tag, model, amount, setAmount, customerData }) {
  const [kickback, setKickback] = useState(null)
  const [sellGoal, setSellGoal] = useState()

  const url = import.meta.env.VITE_GOALS_URL
  const siteUrl = import.meta.env.VITE_SITE_URL
  
  const token = Cookies.get('_access_token')

  const getOrders = async () => {
    if(!tag) return
    await fetch(`${siteUrl}/${url}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token
      },
      body: JSON.stringify({ tag }) 
    })
    .then(response => {
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json(); 
    })
    .then(data => {
      setStats({...stats, sold: data.sum})
      setKickback(data.sumOfKickback)
    })
    .catch(error => {
      console.error(error);
    });
  }
  
  const data = {
    labels: [
      'Mål',
      'Sålt',
    ],
    datasets: [{
      label: [' Din säljstatistik'],
      data: [
        stats.goal, 
        stats.sold, 
      ],
      backgroundColor: [
        '#00B266',
        '#EBFF04',
      ],
      hoverOffset: 4
    }]
  };

  const editSellGoal = () => {
    setPage('settings')
    scrollToTop(3000)
  }

  const getSellGoal = (value) => {
    if(!value) return
    if(isNaN(value)) return

    const parsed = parseInt(value)

    switch (model[0]?.node.value) {
      case "standard":
        setAmount(parsed * 8);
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
    getSellGoal(stats.goal)
  }, [stats])

  useEffect(() => {
    getOrders()
  }, [tag])

  useEffect(() => {
    if(!customerData) return
    const tempSellGoal = customerData.adminInfo.customer.metafields?.edges.filter((edge) => edge?.node?.key === 'sellGoal')[0]?.node.value
    setSellGoal(tempSellGoal)
  }, [customerData])

  return (
    <div className='sell-goals-wrapper'>
      <div className="sell-goals">
        <div className='heading-top-wrapper'>
          <h3 className='clash-font'>
            Säljmål
          </h3>
          <Button
            name={'REDIGERA MÅL'}
            hasBorder={true}
            borderColor={'#274F3E'}
            color={'#274F3E'}
            action={editSellGoal}
          />
        </div>
        <div className='main-wrapper'>
        <div className='statistic-chart-wrapper'>
          <div className='chart-wrapper'>
            <Doughnut data={data} />
          </div>
        </div>
        <div className='sales-wrapper'>
          <p>
            Mål försäljning
          </p>
          <h3>
            {sellGoal ? sellGoal : 0} SEK
          </h3>
          <p>
            Sålt
          </p>
          <h3>
            {stats.sold} SEK
          </h3>
          <p>
            Intjänad förtjänst
          </p>
          <h3 className='earned'>
            {kickback} SEK
          </h3>
        </div>
        </div>
      </div>
    </div>
  )
}
