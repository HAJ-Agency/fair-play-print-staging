import { useState, useEffect } from 'react'
import { getKickbackLevels, menuOptions } from '../helpers/queries.jsx'
import { storeFront } from '../helpers/functions.jsx'

import { Chart as ChartJS, BarElement, CategoryScale, LinearScale } from "chart.js"
import { Bar } from "react-chartjs-2"
import closeModalCross from '../img/cross.svg'

ChartJS.register(BarElement, CategoryScale, LinearScale)

export default function StatsModal({ setIsStatsModalOpen, orders, associationOrders }) {
  const [kickbackLevels, setKickbackLevels] = useState(null)
  const [labelOptions, setLabelOptions] = useState(null)
  const [productsTotalAmount, setProductsTotalAmount] = useState(null)

  const getAssociationOrderAmount = (productCategory) => {
    let orderAmount = 0
    for(let i = 0; i < associationOrders.length; i++) {
      const node = associationOrders[i]
      const orderItems = node.orders

      for(let j = 0; j < orderItems.length; j++) {
        const singleOrder = orderItems[j]
        const singleOrderEdges = singleOrder.lineItems.edges

        for(let x = 0; x < singleOrderEdges.length; x++) {
          const edge = singleOrderEdges[x]

          if(edge.node.product && edge.node.product.tags.includes(productCategory)) {
            const price = edge.node.variant?.price
            orderAmount += Number(price)
          }
        }
      }
    }
    return orderAmount
  }

  const getProductsTotalAmount = (productCategory) => {
    let orderAmount = 0
    for(let i = 0; i < orders.length; i++) {
      const order = orders[i]
      const lineItems = order.lineItems.edges
      
      for(let j = 0; j < lineItems.length; j++) {
        const lineItem = lineItems[j]

        if(lineItem.node.product && lineItem.node.product.tags.includes(productCategory) && lineItem.node.variant) {
          const price = lineItem.node.variant.price
          orderAmount += Number(price)
        }
      }
    }
    return orderAmount
  }

  const getTotalData = () => {
    let amount
    let tempProductsTotal = []
    labelOptions.map((label) => {
      if(associationOrders && associationOrders.length) {
        amount = getAssociationOrderAmount(label.toLowerCase())
      } else {
        amount = getProductsTotalAmount(label.toLowerCase())
      }
      tempProductsTotal.push(amount)
    })
    setProductsTotalAmount(tempProductsTotal)
  }

  useEffect(() => {
    if(!labelOptions) return
    getTotalData()
  }, [labelOptions])

  const data = {
    labels: labelOptions,
    datasets: [{
      label: 'Totalt sålt produkt SEK',
      data: productsTotalAmount,
      backgroundColor: [
        '#274F3E',
        '#274F3E',
        '#00B266',
        '#00B266',
        '#00B266',
        '#FF6108'
      ],
      borderColor: [
        '#274F3E',
        '#274F3E',
        '#00B266',
        '#00B266',
        '#00B266',
        '#FF6108'
      ],
      maxBarThickness: 53,
      borderRadius: 10,
      hoverBorderColor: '#EBFF04',
      borderWidth: 2
    }]
  }

  const obtainKickbackLevels = async () => {
    const data = await storeFront(getKickbackLevels)
    if(!data) return
    const tempKickbacks = JSON.parse(data.data.metaobjects.edges[0].node.fields[0].value)
    setKickbackLevels(tempKickbacks)
  }

  const obtainLabelOptions =  async () => {
    const data = await storeFront(menuOptions)
    if(!data) return
    const tempLabelOptions = JSON.parse(data.data.metaobjects.edges[0].node.fields[0].value)
    setLabelOptions(tempLabelOptions)
  }

  useEffect(() => {
    obtainKickbackLevels()
    obtainLabelOptions()
  }, [])

  return (
    <div className="stats-modal-wrapper">
      <div className="stats-modal">
        <div className='close-btn-wrapper'>
          <button onClick={() => setIsStatsModalOpen(false)}>
            <img src={closeModalCross} alt="Close tab" />
          </button>
        </div>
        <div className='kickback-levels-wrapper'>
          <div className="kickbacks">
            <p>
              KICKBACK:
            </p>
            {kickbackLevels?.kickbacks?.map((kickback, i) => (
              <div className='kickback' key={i}>
                <div className='kickback-circle' style={{background: kickback.color}} />
                <p>
                  {kickback.percentage}%
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className='charts-wrapper'>
          <div className='chart'>
            <h3 className='clash-font'>
              FÖRSÄLJNING I SEK
            </h3>
            <Bar data={data} />
          </div>
        </div>
      </div>
    </div>
  )
}
