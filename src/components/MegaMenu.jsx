import { kebabCase } from "lodash";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import wandImg from "../img/wand-active.svg";

export default function MegaMenu({ setIsMenuOpen, menuCategories }) {
  const [productSlug, setProductSlug] = useState(null);

  const changeCategory = (value) => {
    const tempSlug = value.key;
    setProductSlug(kebabCase(tempSlug));
  };

  useEffect(() => {
    if (!menuCategories) return;
    menuCategories[0].node.fields.sort((a, b) => {
      if (a.key === "posters") return -1;
      if (b.key === "posters") return 1;

      if (a.key === "ramar") return 1;
      if (b.key === "ramar") return -1;

      return 0;
    });
  }, [menuCategories]);

  useEffect(() => {
    changeCategory(menuCategories[0].node.fields[0]);
  }, [menuCategories]);

  return (
    <>
      <div className="mega-menu">
        {menuCategories[0]?.node.fields?.map((product, i) => (
          <div key={product.key} onMouseOver={() => changeCategory(product, i)} className="menu-section">
            <Link onClick={() => setIsMenuOpen(false)} to={`/products/${productSlug}/all`}>
              <h2 className={product.key === productSlug ? "clash-font active" : "clash-font"}>{product.key}</h2>
            </Link>

            <div className={product.key === productSlug ? "border active" : "border"} />

            {product.key === productSlug && (
              <div className="list-wrapper">
                {productSlug !== "ramar" && (
                  <Link onClick={() => setIsMenuOpen(false)} to={`/products/${productSlug}/skapa-sjalv`} className="create-link-wrapper">
                    <p>Skapa själv</p>
                    <img src={wandImg} alt="Create yourself wand" />
                  </Link>
                )}

                <div className="list">
                  {productSlug !== "ramar" && <h4 className="clash-font">Kategorier</h4>}

                  {JSON.parse(product.value, i).map((cat) => (
                    <div key={`create-your-own-${cat}`}>
                      {cat !== "Skapa själv" && (
                        <Link onClick={() => setIsMenuOpen(false)} to={`/products/${productSlug}/${kebabCase(cat)}`}>
                          <p>{cat}</p>
                        </Link>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="megamenu-backdrop" onMouseOver={() => setIsMenuOpen(false)} />
    </>
  );
}
