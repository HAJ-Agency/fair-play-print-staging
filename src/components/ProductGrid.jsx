import { Link } from "react-router-dom";
import { getId, createCorrectDecimal } from "../helpers/functions.jsx";
import { PuffLoader } from "react-spinners";
import { useEffect, useState } from "react";

import Button from "./Button.jsx";

export default function ProductGrid({ products, loaded, filter, setFilteredProducts, filteredProducts, isSorted }) {
  const [lastImage, setLastImage] = useState(null);
  const [index, setIndex] = useState(null);

  const showEnvironmentImage = (edges, i) => {
    const lastImage = edges.at(-1);
    setLastImage(lastImage);
    setIndex(i);
  };

  const sortOnCreateProducts = (a, b) => {
    const getPriority = (item) => {
      if (item.node.tags.includes("foreningsmotiv")) return 1;
      if (item.node.tags.includes("skapa-sjalv")) return 2;
      if (item.node.tags.includes("foretag")) return 3;

      return 4;
    };
    return getPriority(a) - getPriority(b);
  };

  useEffect(() => {
    if (!filter) return;

    if (!filteredProducts) return;

    const filterOnTeam = filteredProducts?.filter((curr) => curr.node.tags.includes(filter) && !curr.node.tags.includes("julkit"));

    setFilteredProducts(filterOnTeam);
  }, [isSorted]);

  useEffect(() => {
    if (!filter) return;

    if (!filteredProducts) return;

    const filterOnTeam = filteredProducts?.filter((curr) => curr.node.tags.includes(filter) && !curr.node.tags.includes("julkit"));

    const sortedProducts = filterOnTeam.sort(sortOnCreateProducts);

    setFilteredProducts(sortedProducts);
  }, []);

  return (
    <>
      {products?.length ? (
        <div className="max-width-block">
          <div className="product-grid-area">
            {products?.map((product, i) => (
              <Link
                onMouseOver={() => showEnvironmentImage(product.node.images.edges, i)}
                onMouseLeave={() => setLastImage(null)}
                to={product.node.tags.includes("skapa-sjalv") ? `/product/${getId(product.node.id)}` : `/product/${getId(product.node.id)}`}
                className="product"
                key={product.node.id}                
              >
                <div className="image-wrapper">
                  {loaded ? (
                    <PuffLoader size={100} color={"#274F3E"} />
                  ) : (
                    <img src={!product.node.tags.includes("skapa-sjalv") && index === i && lastImage ? lastImage?.node.url : product.node.images.edges[0].node.url} alt="Editable product image" loading="lazy" />
                  )}
                  {product.node.tags.includes("skapa-sjalv") && (
                    <div className="overlay">
                      <h3 className='image-wrapper-btn'>PERSONIFIERA</h3>
                    </div>
                  )}
                </div>
                <div className="name-price">
                  <p className="clash-font title">{product.node.title}</p>
                  <div className="price">
                    <p className="clash-font small-text">FRÅN</p>
                    <p className="clash-font">
                      {createCorrectDecimal(product.node.variants.edges[0].node.price.amount)} {product.node.variants.edges[0].node.price.currencyCode}
                    </p>
                  </div>
                </div>
                <div className="product-info-wrapper">
                  <p className="product-info">Läs mer</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      ) : (
        <div className="no-products">
          <p className="clash-font">Inga produkter tillgängliga</p>
        </div>
      )}
    </>
  );
}
