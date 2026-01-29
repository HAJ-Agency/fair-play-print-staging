import { Navigation, Pagination, Scrollbar } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import { getId } from '../helpers/functions.jsx'
import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

import useWindowWidth from '../hooks/useWindowWidth.jsx'
import arrowRight from '../img/arrow-right.svg'
import arrowLeft from '../img/arrow-left.svg'
import Button from './Button.jsx'
import FootballSpinner from './FootballSpinner.jsx'

import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/scrollbar'

export default function FairplaySwiper({ products, setIsEditorOpen }) {
  const [filteredProducts, setFilteredProducts] = useState(null)
  const [swiper, setSwiper] = useState(null)
  const [slides, setSlides] = useState(3.5)
  const [cardIndex, setCardIndex] = useState(null)
  const [cardToggled, setCardToggled] = useState(false)

  const windowWidth = useWindowWidth()

  const location = useLocation()

  const checkIsEditorOpen = () => {
    const tempLocation = window.location.href
    if(!tempLocation.includes('editor')) {
      setIsEditorOpen(false)
    }
  }

  const expandCard = (index) => {
    if(index !== cardIndex) {
      setCardToggled(true)
    } else {
      setCardToggled(!cardToggled)
    }
    setCardIndex(index)
  }

  const filterOutPosters = () => {
    const tempProducts = products?.filter((product) => (
      product.node.tags.includes('utvalda')
    ))
    
    const reversedProducts = tempProducts?.toReversed()    
    setFilteredProducts(reversedProducts)
  }
  
  useEffect(() => {
   checkIsEditorOpen()
  }, [location])
  
   useEffect(() => {
     if(windowWidth < 1100) {
       setSlides(2)
     }
     if(windowWidth < 700) {
       setSlides(1)
     }
     if(windowWidth > 1100) {
       setSlides(3.5)
     }
   }, [windowWidth])

  useEffect(() => {
    filterOutPosters()
  }, [products])

  return (
    <div className='fairplay-swiper'>
      <Swiper
        modules={[Navigation, Pagination, Scrollbar]}
        slidesPerView={slides}
        centeredSlides={false}
        spaceBetween={20}
        scrollbar={{ draggable: true }}
        onSwiper={(swiper) => setSwiper(swiper)}
        >
        {filteredProducts?.map((card, index) => (
          <SwiperSlide key={card.node.id}>
            <div className='product-card' href="/">
              {card.node.images.edges[0].node.url ?
              <div className='image-frame'>
                <img src={card.node.images.edges[0].node.url} alt="Swiper product image" />
              </div> 
                :
                <FootballSpinner />
              }
              <div className='name-price'>
                <p className='clash-font'>{card.node.title}</p>
                <div className='price'>
                  <p className='clash-font small-text'>FRÅN</p>
                  <p className='clash-font'>{card.node.variants.edges[0].node.price.amount} {card.node.variants.edges[0].node.price.currencyCode}</p>
                </div>
              </div>
              <div className='card-info-wrapper'>
                {card.node.description.length > 75 ?
                  <p className='card-info'>{(cardToggled && cardIndex === index) ? card.node.description : `${card.node.description.slice(0, 80)}...`}     
                  <button style={{background: 'none', border: 'none'}} onClick={() => expandCard(index)}>
                    <p>
                      {(cardToggled && cardIndex === index) ? 'Stäng' : 'Läs mer'}
                    </p>
                  </button>
                  </p>
                  :
                  <p className='card-info'>
                    {card.node.description}
                  </p>
                }
              </div>
              <Button 
                name={'HANDLA NU'}
                bgColor={'#00B266'}
                classList={'max-width haj-mt-small'}
                link={`/product/${getId(card.node.id)}`}
                hoverColor={'#11CB7C'}
                />
            </div>
          </SwiperSlide>
        ))}
        <div className='nav-buttons'>
          <button onClick={() => swiper.slidePrev()}>
            <img src={arrowLeft} alt="Arrow left" />
          </button>
          <button onClick={() => swiper.slideNext()}>
            <img src={arrowRight} alt="Arrow Right" />
          </button>
        </div>
      </Swiper>
    </div>
  )
}
