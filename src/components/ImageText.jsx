import Button from "./Button.jsx"

export default function ImageText({ heading, description, data, image, reversed, hasButtons, hasOrangeHeadings, firstSub, secondSub, firstContent, secondContent, check, howItWorksHtml }) {
  return (
    <div className="max-width-block">
    <div className={reversed ? "image-text-wrapper is-row-reversed" : "image-text-wrapper"}>
      <div className="content">
        <h1 className= "clash-font">
          {heading}
        </h1>
        {check ? 
        <div dangerouslySetInnerHTML={{ __html: description }}>
        </div>
        :
        <p>
          {description}
        </p>
      }
        {hasOrangeHeadings ?
        <div className="grid-area">
          {data?.map((item, i) => (
            <div className="grid-item" key={i}>
              <h3 className="clash-font has-orange">
                {item.title}
              </h3>
              <p>
                {item.info}
              </p>
            </div>
          ))}
        </div>
        :
        <div className={!secondSub ? "grid-area single" : "grid-area"}>
          <div className="grid-item">
            <h3 className="clash-font">
              {firstSub}
            </h3>
            <p>
              {firstContent}
            </p>
          </div>
            {!secondSub ? '' : 
                <div className="grid-item">
                <h3 className="clash-font">
                    {secondSub}
                  </h3>
                  {secondContent.map((content, i) => (
                    <div key={i}>
                      <p>
                        {content}
                      </p>
                    </div>
                  ))}
                </div>
            }
      </div>
        }
        {
        hasButtons && 
          <div className="button-wrapper">
            <Button
              name={'LÄS MER'}
              bgColor={'#00B266'}
              link={'about-us'}
            />
            <Button
              name={'KONTAKTA OSS'}
              bgColor={'white'}
              color={'#274F3E'}
              hasBorder={true}
              borderColor={'#274F3E'}
              classList={'haj-ml-9'}
              link={'contact'}
            />
          </div>
        }
      </div>
        <img src={image} alt="Block image" />
    </div>
    </div>
  )
}
