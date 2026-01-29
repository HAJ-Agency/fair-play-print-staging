import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { menuOptions, newMenuCategories } from "../helpers/queries.jsx";
import { storeFront } from "../helpers/functions.jsx";

import fairplayLogo from "../img/fairplay-logo.svg";
import login from "../img/login.svg";
import checkout from "../img/checkout.svg";
import burgerMenu from "../img/burger-menu.svg";
import MobileMenu from "./MobileMenu.jsx";
import Basket from "./Basket.jsx";
import Login from "./Login.jsx";
import LogoutButton from "./LogoutButton.jsx";
import MegaMenu from "./MegaMenu.jsx";
import Cookies from "js-cookie";

export default function Header({
  isAuth,
  setIsAuth,
  openLogin,
  setOpenLogin,
  cart,
  setCart,
  cartId,
  updatedCart,
  setUpdatedCart,
  openBasket,
  setOpenBasket,
  totalAmount,
  setTotalAmount,
  currency,
  setCurrency,
  isPickTeam,
  setIsPickTeam,
  team,
  setTeam,
  teams,
  setTeams,
  hasAnnouncement,
  productsForGettingFrames,
}) {
  const [cartAmount, setCartAmount] = useState(null);
  const [hideAnnouncement, setHideAnnouncement] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [linkLocation, setLinkLocation] = useState(null);
  const [menuCategories, setMenuCategories] = useState(null);
  const [products, setProducts] = useState(null);
  const [productCategories, setProductCategories] = useState(null);

  const accountType = Cookies.get("_account_type");
  const hasEditorBeenClosed = Cookies.get("_fairplay_has_editor_been_closed");

  const location = useLocation();

  const checkIsLinkActive = () => {
    const tempLocation = window.location.href;
    setLinkLocation(tempLocation);
  };

  useEffect(() => {
    checkIsLinkActive();
  }, [location]);

  const getMenuOptions = async () => {
    const data = await storeFront(menuOptions);
    if (!data) return;
    setProductCategories(data.data.metaobjects.edges);
  };

  const getNewMenuCategories = async () => {
    const data = await storeFront(newMenuCategories);
    if (!data) return;
    setMenuCategories(data.data.metaobjects.edges);
  };

  const getCartLength = () => {
    const tempLength = updatedCart?.map((cart) => cart.node.quantity);
    const sum = tempLength.reduce((a, c) => a + c);
    setCartAmount(sum);
  };

  useEffect(() => {
    if (hasAnnouncement) {
      document.addEventListener("scroll", () => {
        if (window.scrollY > 0) {
          setHideAnnouncement(true);
        } else {
          setHideAnnouncement(false);
        }
      });
    }
  });

  useEffect(() => {
    if (!updatedCart?.length) {
      setCartAmount(null);
    } else {
      getCartLength();
    }
  }, [updatedCart]);

  useEffect(() => {
    if (hasEditorBeenClosed === "closed") {
      setOpenBasket(true);
    } else {
      setOpenBasket(false);
    }
  }, []);

  useEffect(() => {
    getMenuOptions();
    getNewMenuCategories();
  }, []);

  useEffect(() => {
    if (!productCategories) return;
    const tempProducts = JSON.parse(productCategories[0].node.fields.filter((field) => field.key === "produkter")[0].value);
    setProducts(tempProducts);
  }, [productCategories]);

  return (
    <>
      {!isOpen ? (
        <header>
          <div className={!hideAnnouncement ? "fairplay-header announcement" : "fairplay-header"}>
            <div className="menu">
              <Link key="header__menu" to="/" onMouseOver={() => setIsMenuOpen(false)}>
                <img className="logo" src={fairplayLogo} alt="Fairplay logo" />
              </Link>
              <Link
                key="header__products"
                className={linkLocation && linkLocation.includes("products") ? "item active" : "item"}
                onMouseOver={() => setIsMenuOpen(true)}
                onClick={() => setIsMenuOpen(false)}
                to="products/kategorier/skapa-sjalv-alla"
              >
                PRODUKTER
              </Link>
              <div className="mega-menu-wrapper-relative">{isMenuOpen && <MegaMenu setIsMenuOpen={setIsMenuOpen} products={products} menuCategories={menuCategories} />}</div>
              <Link key="menu__start-selling" onMouseOver={() => setIsMenuOpen(false)} className={linkLocation && linkLocation.includes("start-selling") ? "item active" : "item"} to="start-selling">
                BÖRJA SÄLJA
              </Link>
              <Link key="menu__how-it-works" onMouseOver={() => setIsMenuOpen(false)} className={linkLocation && linkLocation.includes("how-it-works") ? "item active" : "item"} to="how-it-works/top">
                HUR DET FUNGERAR
              </Link>
              {isAuth && (
                <Link
                  key="menu__my-pages"
                  onMouseOver={() => setIsMenuOpen(false)}
                  className={linkLocation && (linkLocation.includes("admin") || linkLocation.includes("association")) ? "item active" : "item"}
                  to={accountType === "association" ? "association" : "admin"}
                >
                  MINA SIDOR
                </Link>
              )}
              <Link key="menu__about-us" onMouseOver={() => setIsMenuOpen(false)} className={linkLocation && linkLocation.includes("about-us") ? "item active" : "item"} to="about-us">
                OM OSS
              </Link>
              <Link key="menu__contact" onMouseOver={() => setIsMenuOpen(false)} className={linkLocation && linkLocation.includes("contact") ? "item active" : "item"} to="contact">
                KONTAKT
              </Link>
            </div>
            <div onMouseOver={() => setIsMenuOpen(false)} className="login-checkout">
              {!isAuth ? (
                <button onClick={() => setOpenLogin(true)} className="login-button">
                  <img src={login} alt="Login" />
                  <p>LOGGA IN</p>
                </button>
              ) : (
                <LogoutButton setIsAuth={setIsAuth} />
              )}
              <button className="basket-button" onClick={() => setOpenBasket(true)}>
                <img src={checkout} alt="Checkout" />
                <p>VARUKORG</p>
                {cartAmount && (
                  <div className="cart-indicator">
                    <p className="clash-font">{cartAmount}</p>
                  </div>
                )}
              </button>
            </div>
            <img
              onClick={() => {
                setIsOpen(true);
              }}
              className="burger-menu"
              src={burgerMenu}
              alt="Menu"
            />
          </div>
        </header>
      ) : (
        <MobileMenu setIsOpen={setIsOpen} setOpenBasket={setOpenBasket} setOpenLogin={setOpenLogin} cartAmount={cartAmount} />
      )}
      {openBasket && (
        <Basket
          setOpenBasket={setOpenBasket}
          cart={cart}
          setCart={setCart}
          cartId={cartId}
          updatedCart={updatedCart}
          setUpdatedCart={setUpdatedCart}
          totalAmount={totalAmount}
          setTotalAmount={setTotalAmount}
          currency={currency}
          setCurrency={setCurrency}
          teams={teams}
          setTeams={setTeams}
          team={team}
          setTeam={setTeam}
          isPickTeam={isPickTeam}
          setIsPickTeam={setIsPickTeam}
          productsForGettingFrames={productsForGettingFrames}
          hasEditorBeenClosed={hasEditorBeenClosed}
          cartAmount={cartAmount}
        />
      )}
      {openLogin && <Login setOpenLogin={setOpenLogin} setIsAuth={setIsAuth} />}
    </>
  );
}
