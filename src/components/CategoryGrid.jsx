import { useState, useEffect } from 'react'
import { storeFront } from '../helpers/functions.jsx'
import { categoriesForCategoryGrid } from '../helpers/queries.jsx'
import { Link } from 'react-router-dom'

export default function CategoryGrid({ categoryFilter, urlFilter, location }) {
  const [categories, setCategories] = useState(null)
  const [isOther, setIsOther] = useState(false)

  const fetchCategories = async () => {
    const data = await storeFront(categoriesForCategoryGrid)
    if(!data) return
    let tempData = data.data.metaobjects.edges
    let tempCategories

    if (categoryFilter === 'ovriga-produkter') {

      tempCategories = tempData.filter((category) => 
          category.node.fields.filter((field) => field.key === 'titel')[0].value !== 'MUGGAR' &&
          category.node.fields.filter((field) => field.key === 'titel')[0].value !== 'VYKORT' &&
          category.node.fields.filter((field) => field.key === 'titel')[0].value !== 'KALENDRAR'
      );
      setIsOther(true)
  } else {
    tempCategories = tempData.filter((category) => 
    category.node.fields.filter((field) => field.key === 'titel')[0].value !== 'RAMAR');
    setIsOther(false)
  }
    setCategories(tempCategories)
  }

  useEffect(() => {
    fetchCategories()
  }, [categoryFilter])
  
  return (
    <div className='category-grid-wrapper'>
      {categories?.map((category, i) => (
        <Link key={i} to={isOther ? category.node.fields.filter((field) => field.key === 'ovrigt_slug')[0].value : category.node.fields.filter((field) => field.key === 'slug')[0].value}>
          <div className='img-overlay-wrapper'>
            <img src={category.node.fields.filter((field) => field.key === 'bild')[0].reference.image.url} alt="Category Image" />
            <div className='overlay' />
          </div>
          <h3 className='clash-font'>
            {category.node.fields.filter((field) => field.key === 'titel')[0].value}
          </h3>
        </Link>
      ))}
    </div>
  )
}
