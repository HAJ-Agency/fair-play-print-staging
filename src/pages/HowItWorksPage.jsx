import { useEffect, useState } from 'react'
import { storeFront, scrollToTop } from '../helpers/functions.jsx'
import { useParams, useLocation } from 'react-router-dom'
import useWindowWidth from '../hooks/useWindowWidth.jsx'
import { coverImageQuery, howItWorksBlocksQuery, faqHtmlContent, howItWorksHtmlContent } from '../helpers/queries.jsx'

import Button from '../components/Button.jsx'
import Procedure from '../components/Procedure.jsx'
import Reviews from '../components/Reviews.jsx'
import ImageText from '../components/ImageText.jsx'
import Faq from '../components/Faq.jsx'

export default function HowItWorksPage() {
  const [faqInfo, setFaqInfo] = useState(null)
  const [coverImage, setCoverImage] = useState(null)
  const [howItWorksBlocks, setHowItWorksBlocks] = useState(null)
  const [howItWorksHtml, setHowItWorksHtml] = useState(null)

  const { scroll } = useParams()

  const location = useLocation()

  const windowWidth = useWindowWidth()

  const getHowItWorksBlocks = async () => {
    const data = await storeFront(howItWorksBlocksQuery)
    if(!data) return
    setHowItWorksBlocks(data.data.metaobjects.edges)
  }

  const getCoverImage = async () => {
    const data = await storeFront(coverImageQuery)
    if(!data) return
    setCoverImage(data.data.metaobjects.edges[0].node.fields[0].reference.image.url)
  }

  const getFaqHtml = async () => {
    const data = await storeFront(faqHtmlContent)
    if(!data) return
    setFaqInfo(data.data.articles.edges)
  }

  const getHowItWorksHtml = async () => {
    const data = await storeFront(howItWorksHtmlContent)
    if(!data) return
    setHowItWorksHtml(data.data.articles.edges)
  }

  const correctScrollHeight = () => {
    if(scroll === 'faq') {
      scrollToTop()
      setTimeout(() => {
        if(windowWidth > 768) {
          scrollToTop(3000)
        } else {
          scrollToTop(4100)
        }
      }, 1000);
    } else {
      scrollToTop()
    }
  } 

  useEffect(() => {
    correctScrollHeight()
  }, [location])

  useEffect(() => {
    getFaqHtml()
    getCoverImage()
    getHowItWorksBlocks()
    getHowItWorksHtml()
  }, [])

  return (
    <div className="how-it-works-page">
      <div className='max-width-block'>
        <div className="hero-wrapper">
          <div className='hero-block' style={{backgroundImage: `url(${coverImage})`}} />
        </div>
      </div>
      <div className='max-width-block'>
        <div className='top-wrapper'>
          <div className='info'>
            <h1 className='clash-font'>
              Hur det fungerar
            </h1>
            <p>
              Att börja sälja med Fair Play Print är enkelt! Börja med att anmäla ert intresse här!
            </p>
            <Button
              name={'BÖRJA SÄLJA'}
              bgColor={'#00B266'}
              link={'/start-selling'}
            />
          </div>
          <Procedure />
        </div>
      </div>
      <div className='max-width-block has-background'>
        <div className='how-it-works-reviews'>
          <div className='reviews-quote'>
              <h1 className='clash-font'>
                Omdömen
              </h1>
              <p>
                Det här tycker våra samarbetspartners om oss!
              </p>
          </div>
          <Reviews />
        </div>
      </div>
      {howItWorksHtml?.map((block, key) => (
        <ImageText
        key={key}
        check={true}
        heading={block.node.title}
        image={block.node.image.originalSrc}
        description={block.node.contentHtml}
        // heading={block.node.fields.filter((curr) => curr.key === 'heading')[0].value}
        // description={block.node.fields.filter((curr) => curr.key === 'ingress')[0].value}
        // firstSub={block.node.fields.filter((curr) => curr.key === 'underrubrik_1')[0].value}
        // secondSub={block.node.fields.filter((curr) => curr.key === 'underrubrik_2')[0]?.value}
        // firstContent={block.node.fields.filter((curr) => curr.key === 'content_1')[0].value}
        // secondContent={block.node.fields.filter((curr) => curr.key === 'content_2')[0]?.value}
        // image={block.node.fields.filter((curr) => curr.key === 'bild')[0].reference.image.url}
        reversed={key === 1 ? true : false}
      />
      ))}
      <div className='max-width-block'>
        <div id='faq' className='faq-block-wrapper'>
          <div className='buttons-wrapper'>
            <h1 className='clash-font'>
              Vanliga frågor
            </h1>
            <p>
              Undrar du över något? Du är inte ensam! Här är våra mest ställda frågor – och svaren som ger dig klarhet snabbare än du hinner säga Fairplay!
            </p>
            <div className='flex-buttons'>
              <Button
                name={'KONTAKTA OSS'}
                bgColor={'#00B266'}
                link={'/contact'}
              />
              <Button 
                name={'BÖRJA SÄLJA'}
                color={'#274F3E'}
                hasBorder={true}
                borderColor={'#274F3E'}
                link={'/start-selling'}
                classList={'haj-ml-9'}
              />
            </div>
          </div>
          <Faq check={false} data={faqInfo} />
        </div>
      </div>
    </div>
  )
}