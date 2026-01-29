import { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { keyPress } from '../helpers/functions.jsx';

import arrowRight from '../img/chevron-right.svg'
import arrowLeft from '../img/chevron-left.svg'
import useWindowWidth from '../hooks/useWindowWidth.jsx'

import 'swiper/css';

export default function SingleSwiper({ product, index, setIndex }) {
  const [swiper, setSwiper] = useState(null)
  const [isFullScreen, setIsFullScreen] = useState(false)
  const [fullScreenImage, setFullScreenImage] = useState(null)
  const [allImages, setAllImages] = useState(null)
  const [imageIndex, setImageIndex] = useState(null)

  const windowWidth = useWindowWidth()

  const goFullScreen = (image, index) => {
    setIsFullScreen(true)
    setFullScreenImage(image)
    setImageIndex(index)
  }
  
  const switchImage = (dir) => {
    let tempIndex
    if(dir === "prev" && imageIndex >= 1) {
      tempIndex = imageIndex - 1
      setImageIndex(tempIndex)
      setFullScreenImage(allImages[tempIndex].node.url)
    }

    if(dir === "next" && imageIndex < allImages.length - 1) {
      tempIndex = imageIndex + 1
      setImageIndex(tempIndex)
      setFullScreenImage(allImages[tempIndex].node.url)
    }
  }

  useEffect(() => {
    if(swiper !== null) {
      swiper.slideTo(index)
    }
  }, [index])

  useEffect(() => {
    keyPress('Escape', setIsFullScreen, false)
  }, [])

  useEffect(() => {
    if(!product) return
    const tempImages = product.node.images.edges
    setAllImages(tempImages)
  }, [])

  return (
    <>
    <div className='single-swiper-wrapper'>
      <button onClick={() => swiper.slidePrev()}>
        <img src={arrowLeft} alt="Arrow left" />
      </button>
      <Swiper
        onSwiper={(swiper) => setSwiper(swiper)}
        onSlideChange={() => setIndex(swiper.activeIndex)}
      >
        {product?.node.images.edges.map((image, key) => (
          <SwiperSlide key={key}>
            <div className='product-card'>
            <img onClick={() => goFullScreen(image.node.url, key)} src={image.node.url} alt="Product image" />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <button onClick={() => swiper.slideNext()}>
        <img src={arrowRight} alt="Arrow right" />
      </button>
    </div>
    {(isFullScreen && windowWidth > 600) &&
    <>
      <div className='full-screen-image' >
        <button className={imageIndex > 0 ? '' : 'not-active'} onClick={() => switchImage("prev")}>
          <img src={arrowLeft} alt="Arrow Left" />
        </button>
        <div className='img-wrapper'>
          <img src={fullScreenImage} alt="Full screen image" />
            <button onClick={() => setIsFullScreen(false)}>
              <p>x</p>
            </button>
        </div>
        <button className={imageIndex < allImages.length - 1  ? '' : 'not-active'} onClick={() => switchImage("next")}>
          <img src={arrowRight} alt="Arrow Right" />
        </button>
      </div>
      </>
    }
    </>
  )
}
