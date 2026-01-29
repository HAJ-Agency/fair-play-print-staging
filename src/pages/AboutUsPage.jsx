import { useEffect, useState } from 'react'
import { scrollToTop, storeFront } from '../helpers/functions.jsx'
import { aboutUsHtmlContent } from '../helpers/queries.jsx'

export default function AboutUsPage() {
  const [aboutUsInfo, setAboutUsInfo] = useState(null)
  const [vision, setVision] = useState(null)
  const [coverImage, setCoverImage] = useState(null)
  const [aboutUsTextBlock, setAboutUsTextBlock] = useState(null)

  const aboutUsQuery = `{
    metaobjects(type: "om_oss", first: 1) {
      edges {
        node {
          fields {
            reference {
              ... on MediaImage {
                image {
                  url
                }
              }
            }
            key
            value
          }
        }
      }
    }
  }`

  const getAboutUsPageInfo = async () => {
    const data = await storeFront(aboutUsQuery)
    if(!data) return
    setAboutUsInfo(data.data.metaobjects.edges[0])
  }

  const getHTML = async () => {
    const data = await storeFront(aboutUsHtmlContent)
    if(!data) return
    setAboutUsTextBlock(data.data.article.contentHtml)
    setVision(data.data.article.title)
  }

  useEffect(() => {
    getAboutUsPageInfo()
    scrollToTop()
    getHTML()
  }, [])

  useEffect(() => {
    if(!aboutUsInfo) return
    const tempImage = aboutUsInfo.node.fields.filter((curr) => curr.key === 'omslagsbild')
    setCoverImage(tempImage[0].reference.image.url)
  }, [aboutUsInfo])

  return (
    <div className="about-us-page">
      <div className='heading-wrapper'>
        <h1 className='clash-font'>
          {vision}
        </h1>
      </div>
      <div className='max-width-block'>
        <div className="hero-wrapper">
          <div className='hero-block' style={{backgroundImage: `url(${coverImage})`}} />
        </div>
      </div>
      <div className='max-width-block'>
        <div className='text-wrapper'>
          <h2 className='clash-font'>
            Varför startade fair play print?
          </h2>
          <div className='about-us-text-block' dangerouslySetInnerHTML={{ __html: aboutUsTextBlock }}></div>
        </div>
      </div>
    </div>
  )
}
