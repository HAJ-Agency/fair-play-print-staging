import { holidayKitQuery } from "../helpers/queries.jsx"
import { storeFront, scrollToTop } from "../helpers/functions.jsx"
import { useState, useEffect } from "react"
import { useParams } from "react-router-dom"

import HolidayKitForm from "../components/HolidayKitForm.jsx"

export default function HolidayKit() {
  const [holidayKit, setHolidayKit] = useState(null)

  const { submit } = useParams()

  const getHolidayKit = async () => {
    const data = await storeFront(holidayKitQuery)
    if(!data) return
    setHolidayKit(data.data.metaobjects.edges)
  }

  useEffect(() => {
    if(submit === 'submit') {
      scrollToTop()
      setTimeout(() => {
        scrollToTop(700)
      }, 1000);
    } else {
      scrollToTop()
    }
  }, [submit])
  
  useEffect(() => {
    getHolidayKit()
  }, [])

  return (
    <>
    <div className="max-width-block">
      <div className="holiday-kit-wrapper">
        <div className="info">
          <h1 className="clash-font">
            {holidayKit && holidayKit[0]?.node.fields.filter((field) => field.key === 'rubrik')[0]?.value}
          </h1>
          <h3>
          {holidayKit && holidayKit[0]?.node.fields.filter((field) => field.key === 'ingress')[0]?.value}
          </h3>
          <h2 className="clash-font">
          {holidayKit && holidayKit[0]?.node.fields.filter((field) => field.key === 'andra_rubrik')[0]?.value}
          </h2>
          <p>
          {holidayKit && holidayKit[0]?.node.fields.filter((field) => field.key === 'andra_ingress')[0]?.value}
          </p>
          <h4 className="clash-font">
          {holidayKit && holidayKit[0]?.node.fields.filter((field) => field.key === 'tredje_rubrik')[0]?.value}
          </h4>
          <p>
          {holidayKit && holidayKit[0]?.node.fields.filter((field) => field.key === 'tredje_ingress')[0]?.value}
          </p>
          <a className="link-button" href="#holiday-submit-link">
            ANMÄL INTRESSE
          </a>
        </div>
        <img src={holidayKit && holidayKit[0]?.node.fields.filter((field) => field.key === 'bild')[0]?.reference.image.url} alt="Holiday kit" />
      </div>
    </div>
    <div className="max-width-block">
      <div className="form-wrapper" id="holiday-submit-link">
        <h2 className="clash-font">Anmälan julkit</h2>
        <HolidayKitForm />
      </div>
    </div>
    </>
  )
}
