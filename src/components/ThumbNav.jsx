export default function ThumbNav({ product, setIndex, index }) {
  return (
    <div className='thumbnav-wrapper'>
      {product?.node.images.edges.map((image, key) => (
          <button onClick={() => setIndex(key)} className={key === index ? 'thumbnav-item active' : 'thumbnav-item'} key={key}>
            <img src={image?.node.url} alt="Product image" />
          </button>        
      ))}
    </div>
  )
}
