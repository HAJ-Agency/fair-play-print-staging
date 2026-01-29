import SortingButton from "./SortingButton.jsx"
import FilterButton from "./FilterButton.jsx"

export default function Filter({ filteredProducts, setFilteredProducts, setIsSorted, isSorted, originalState, isProductMenuOpen, setIsProductMenuOpen }) {

  return (
    <div className="max-width-block">
      <div className='filter-wrapper'>
        <FilterButton
          filteredProducts={filteredProducts}
          setFilteredProducts={setFilteredProducts}
          originalState={originalState}
          isSorted={isSorted}
          setIsSorted={setIsSorted}
          isProductMenuOpen={isProductMenuOpen}
          setIsProductMenuOpen={setIsProductMenuOpen}
        />
        <SortingButton
          filteredProducts={filteredProducts}
          setFilteredProducts={setFilteredProducts}
          setIsSorted={setIsSorted}
          isSorted={isSorted}
        />
      </div>
    </div>
  )
}
