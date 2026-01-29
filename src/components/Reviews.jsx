import reviewStars from '../helpers/functions.jsx'
import { useEffect, useState } from 'react'
import { storeFront } from '../helpers/functions.jsx'
import userImg from '../img/user.png'

import { reviewTextHtmlContent, reviewsQuery } from '../helpers/queries.jsx'

export default function Reviews() {
  const [reviews, setReviews] = useState(null)
  const [reviewTextContent, setReviewTextContent] = useState(null)
  
  const getReviews = async () => {
   const data = await storeFront(reviewsQuery)
   if(!data) return 
   setReviews(data.data.metaobjects.edges)
  }

  const getReviewsTextContent = async () => {
    const data = await storeFront(reviewTextHtmlContent)
    if(!data) return 
    setReviewTextContent(data.data.articles.edges)
   }

  useEffect(() => {
    getReviews()
    getReviewsTextContent()
  }, [])

  return (
    <div className='reviews-wrapper'>
      {reviews?.map((review, key) => (
        <div className='review' key={key}>
          {review.node.fields[1].value > 0 && reviewStars(parseInt(review.node.fields[1].value))}
          <div className='review-content clash-font' dangerouslySetInnerHTML={{ __html: reviewTextContent && reviewTextContent[key]?.node.contentHtml}} />
          <div className='customer'>
            <img src={review.node.fields[2].reference.image.url ? review.node.fields[2].reference.image.url : userImg} alt="Review avatar" />
            <p className='haj-ml-9'>
              {review.node.fields[3].value}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
