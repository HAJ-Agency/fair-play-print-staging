import { procedureData } from "../helpers/constants.jsx"

export default function Procedure() {
  return (
    <div className="procedure-top-wrapper">
      {procedureData?.map((procedure, i) => (
        <div className="procedure-wrapper" key={procedure.id}>
          <div className="index-wrapper">
            <div className="index">
              <h3 className="clash-font">
                {i + 1}
              </h3>
            </div>
            {i + 1 >= procedureData.length ? "" : <div className="pin"/>}
             
          </div>
          <div className="info-wrapper">
            <h3 className="clash-font">
              {procedure.title}
            </h3>
            <p>
              {procedure.info}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
