import { startInfoFoundation, firstInfoFoundation, secondInfoFoundation, quoteBlockFoundation } from "../helpers/queries.jsx"
import { storeFront } from "../helpers/functions.jsx"
import { useEffect, useState } from 'react'

import Cookies from "js-cookie"
import foundationLogo from '../img/fp-foundation-logo.svg'
import FoundationForm from '../components/FoundationForm.jsx'

export default function FoundationPage() {
  const [startInfo, setStartInfo] = useState(null)
  const [firstInfo, setFirstInfo] = useState(null)
  const [secondInfo, setSecondInfo] = useState(null)
  const [quoteInfo, setQuoteInfo] = useState(null)
  const [totalSum, setTotalSum] = useState(null)

  const url = import.meta.env.VITE_GOALS_URL
  const siteUrl = import.meta.env.VITE_SITE_URL

  const getOrders = async () => {

    await fetch(`${siteUrl}/${url}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ tag: 'fairplay-foundation' }) 
    })
    .then(response => {
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json(); 
    })
    .then(data => {
      setTotalSum(data.sum)
    })
    .catch(error => {
      console.error(error);
    });
  }

  const getInformation = async () => {
    const tempStart = await storeFront(startInfoFoundation)
    if(!tempStart) return
    setStartInfo(tempStart.data.metaobjects.edges)
    const tempFirst = await storeFront(firstInfoFoundation)
    if(!tempFirst) return
    setFirstInfo(tempFirst.data.metaobjects.edges)
    const tempSecond = await storeFront(secondInfoFoundation)
    if(!tempSecond) return
    setSecondInfo(tempSecond.data.metaobjects.edges)
    const tempQuote = await storeFront(quoteBlockFoundation)
    if(!tempQuote) return
    setQuoteInfo(tempQuote.data.metaobjects.edges)
  }

  useEffect(() => {
    getInformation()
  }, [])

  useEffect(() => {
    Cookies.set('_fairplay_support_team', 'fairplay-foundation')
    getOrders()
  }, [])

  return (
    <div className="foundation-page">
      <div className="start-info-block">
        <h1 className="clash-font">
          {startInfo && startInfo[0].node.fields.filter((field) => field.key === 'heading')[0].value}
        </h1>
        <p>
        {startInfo && startInfo[0].node.fields.filter((field) => field.key === 'paragraph')[0].value}
        </p>
      </div>
      <div className="max-width-block bg">
        <div className="first-info-block">
          <div className="first-info-wrapper">
            <div className="block-1">
              <h2 className="clash-font">
                {firstInfo && firstInfo[0].node.fields.filter((field) => field.key === 'heading')[0].value}
              </h2>
              <p>
                {firstInfo && firstInfo[0].node.fields.filter((field) => field.key === 'first_text')[0].value}
              </p>
            </div>
            <div className="list-wrapper">
              <h3 className="clash-font">
                {firstInfo && firstInfo[0].node.fields.filter((field) => field.key === 'second_heading')[0].value}
              </h3>
              <div className="list-item">
                <h3>
                  1.
                </h3>
                <p>
                  {firstInfo && firstInfo[0].node.fields.filter((field) => field.key === 'punkt_1')[0].value}
                </p>
              </div>
              <div className="list-item">
                <h3>
                  2.
                </h3>
                <p>
                  {firstInfo && firstInfo[0].node.fields.filter((field) => field.key === 'punkt_2')[0].value}
                </p>
              </div>
              <div className="list-item">
                <h3>
                  3.
                </h3>
                <p>
                  {firstInfo && firstInfo[0].node.fields.filter((field) => field.key === 'punkt_3')[0].value}
                </p>
              </div>
            </div>
          </div>
          <div className="img-wrapper">
            <img src={firstInfo && firstInfo[0].node.fields.filter((field) => field.key === 'bild')[0].reference.image.url} alt="Foundation image" />
          </div>
        </div>
      </div>
      <div className="total-income">
        <p>
          Fonden har i dagsläget samlat in
        </p>
        <div className="amount">
          <h2>
            {totalSum ? totalSum : 0}
          </h2>
          <p>
            SEK
          </p>
        </div>
      </div>
      <div className="max-width-block">
        <div className="foundation-form-wrapper">
          <div className="apply-info">
            <img src={foundationLogo} alt="Foundation logo" />
            <h2 className="clash-font">
              {secondInfo && secondInfo[0].node.fields.filter((field) => field.key === 'heading')[0].value}
            </h2>
            <p>
              {secondInfo && secondInfo[0].node.fields.filter((field) => field.key === 'first')[0].value}
            </p>
            <p>
              {secondInfo && secondInfo[0].node.fields.filter((field) => field.key === 'second')[0].value}
            </p>
            <p>
              {secondInfo && secondInfo[0].node.fields.filter((field) => field.key === 'third')[0].value}
            </p>
          </div>
          <div className="inner-foundation-form-wrapper">
            <FoundationForm />
          </div>
        </div>
      </div>
      <div className="max-width-block bg">
        <div className="quote-block">
          <div className="img-wrapper">
            <img src={quoteInfo && quoteInfo[0].node.fields.filter((field) => field.key === 'bild')[0].reference.image.url} alt="Foundation image" />
          </div>
          <div className="quote-info">
            <h2 className="clash-font">
              {quoteInfo && quoteInfo[0].node.fields.filter((field) => field.key === 'heading')[0].value}
            </h2>
            <p>
              {quoteInfo && quoteInfo[0].node.fields.filter((field) => field.key === 'paragraph')[0].value}
            </p>
            <h4>
            {quoteInfo && quoteInfo[0].node.fields.filter((field) => field.key === 'namn')[0].value}
            </h4>
            <p>
            {quoteInfo && quoteInfo[0].node.fields.filter((field) => field.key === 'team')[0].value}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
