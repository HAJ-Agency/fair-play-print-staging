import starRating from "../img/rating-star.svg";

const reviewStars = (num) => {
  let stars = [];
  for (let i = 0; i < num; i++) {
    stars.push(<img alt="Review star" key={i} src={starRating} />);
  }
  return <div>{stars}</div>;
};

export default reviewStars;

const url = import.meta.env.VITE_SHOPIFY_STOREFRONT_URL;
const key = import.meta.env.VITE_SHOPIFY_STOREFRONT_TOKEN;

export async function storeFront(query, variables = {}) {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": key,
    },
    body: JSON.stringify({ query, variables }),
  });
    
  return response.json();
}

export const calculateTotal = (products) => {
  let concat = [];
  let total;
  let sum = 0;
  if (products) {
    products.forEach((product) => {
      let value = parseInt(product.node.variants.edges[0].node.price.amount);
      concat.push(value);
      total = concat.reduce((acc, curr) => acc + curr, sum);
    });
  }

  return total;
};

export const scrollToTop = (value) => {
  window.scrollTo({
    top: value ? value : 0,
    left: 0,
    behavior: "smooth",
  });
};

export const duplicate = (data) => {
  if (Array.isArray(data)) {
    let newData = [...data, ...data];
    return newData;
  } else {
    console.error("Data must be of type array");
  }
};

export const keyPress = (type, callback, trigger) => {
  document.addEventListener("keydown", (e) => {
    if (e.key === type) {
      callback(trigger);
    }
  });
};

export const getId = (input) => {
  const result = input.split("Product/")[1];

  return result;
};

export const getPageAmount = (amount) => {
  if (!amount) return;

  const pages = [];

  for (let i = 0; i < amount; i++) {
    pages.push(i);
  }
  return pages;
};

export const createCorrectDecimal = (price) => {
  let newPriceString;

  const splitPrice = price.split(".");
  const currentPrice = splitPrice[0];
  const decimal = splitPrice[1];
  if (decimal > 0) {
    newPriceString = price;
  } else {
    newPriceString = currentPrice;
  }
  return newPriceString;
};

export const sortAToZ = (array) => {
  const tempSorted = array?.sort((a, b) => {
    if (a.node.title < b.node.title) {
      return -1;
    }
    if (a.node.title > b.node.title) {
      return 1;
    }
    return 0;
  });
  return tempSorted;
};
