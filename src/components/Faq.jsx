import { useState } from 'react'

import arrowUp from '../img/arrow-up.svg'
import arrowDown from '../img/arrow-down.svg'
import plus from '../img/plus.svg'
import minus from '../img/minus.svg'

export default function Faq({ check, data }) {

  const [isOpen, setIsOpen] = useState(0)
  
  const toggleAnswers = (i) => {
    setIsOpen((index) => (index === i ? null : i))
  }

  return (
    <div className={check ? 'faq-wrapper full-w' : 'faq-wrapper'}>
      {data?.map((faq, i) => (
        <div onClick={() => toggleAnswers(i)} className={i === 0 ?'faq has-top-border' : 'faq'} key={i}>
          <div>
            {check ?
              <h3 className='clash-font'>{faq.heading}</h3>
              :
              <h3 className='clash-font'>{faq.node.title}</h3>
            }
            {check ? 
              <img src={isOpen === i ? minus : plus} alt="Minus or plus" />
              :
              <img src={isOpen === i ? arrowUp : arrowDown} alt="Arrow" />
            }
          </div>
          {isOpen === i && (
            <>
            {(check && i === 1) ? (
              <p>
                {faq.description}
              </p>
            )
            :
            !check
            ?
              <div className='faq-html' dangerouslySetInnerHTML={{ __html: faq.node.contentHtml}}>
              </div>
              :
              ''
            }
            {(check && i === 0) &&
            <div className='html-desc' dangerouslySetInnerHTML={{ __html: faq.description }}>
            </div>
            }
            </>
          )}
        </div>
      ))}
    </div>
  )
}
