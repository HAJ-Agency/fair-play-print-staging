export const productsQuery = `
{
  products(first: 200) {
    edges {
      node {
        id
        title
        description
        tags
        metafields(identifiers: [
          {namespace: "printess", key: "templateName"},
          {namespace: "custom", key: "top_description"},
          {namespace: "custom", key: "bottom_description"}
        ]) {
          id
          namespace
          key
          value
        }
        images(first: 5) {
          edges {
            node {
              id
              url
              altText
            }
          }
        }
        variants(first: 100) {
          edges {
            node {
              id
              price {
                amount
                currencyCode
              }
              selectedOptions {
                name
                value
              }
            }
          }
        }
      }
    }
  }
}
`

export const editableProductsQuery = `{
  products(first: 200, query: "tag:editable") {
    edges {
      node {
        id
        title
        description
        tags
        metafield(key: "templateName", namespace: "printess") {
          id
          namespace
          value
        }
        images(first: 5) {
          edges {
            node {
              id
              url
              altText
            }
          }
        }
        variants(first: 10) {
          edges {
            node {
              id
              price {
                amount
                currencyCode
              }
              selectedOptions {
                name
                value
              }
            }
          }
        }
      }
    }
  }
}
`

export const getLoginToken = `mutation customerAccessTokenCreate($input: CustomerAccessTokenCreateInput!) {
  customerAccessTokenCreate(input: $input) {
    customerAccessToken {
      accessToken
    }
    customerUserErrors {
      message
    }
  }
}`

export const deleteLoginAccesstoken = `mutation customerAccessTokenDelete($customerAccessToken: String!) {
  customerAccessTokenDelete(customerAccessToken: $customerAccessToken) {
    deletedAccessToken
    deletedCustomerAccessTokenId
    userErrors {
      field
      message
    }
  }
}`

export const cartQuery = `query ($id: ID!) {
  cart(
    id: $id
  ) {
    id
    createdAt
    updatedAt
    lines(first: 30) {
      edges {
        node {
          id
          quantity
          merchandise {
            ... on ProductVariant {
              id
							title
              price {
								amount
							}
							    product {
     								id
      							title
										tags
                    metafield (namespace: "custom", key: "kickback") {
                      value
                    }
										description
										  images(first: 10) {
												edges {
													node {
														id
														url
														altText
													}
												}
											}
              variants(first: 30) {
                edges {
                  node {
                    id
                    price {
                      amount
                      currencyCode
                    }
                    selectedOptions {
                      name
                      value
                    }
                  }
                }
              }
   		 				}
            }
          }
          attributes {
            key
            value
          }
        }
      }
    }
    attributes {
      key
      value
    }
    cost {
      totalAmount {
        amount
        currencyCode
      }
      subtotalAmount {
        amount
        currencyCode
      }
      totalTaxAmount {
        amount
        currencyCode
      }
      totalDutyAmount {
        amount
        currencyCode
      }
    }
    buyerIdentity {
      email
      phone
      customer {
        id
      }
      countryCode
      deliveryAddressPreferences {
        ... on MailingAddress {
          address1
          address2
          city
          provinceCode
          countryCodeV2
          zip
        }
      }
    }
  }
}`

export const addCartItem = `mutation cartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
  cartLinesAdd(cartId: $cartId, lines: $lines) {
  cart {
    id
    createdAt
    updatedAt
    lines(first: 30) {
      edges {
        node {
          id
          quantity
          merchandise {
            ... on ProductVariant {
              id
							title
              price {
								amount
							}
							    product {
     								id
      							title
										tags
                    metafield (namespace: "custom", key: "kickback") {
                      value
                    }
										description
										  images(first: 10) {
												edges {
													node {
														id
														url
														altText
													}
												}
											}
					variants(first: 30) {
          edges {
            node {
              id
              price {
                amount
                currencyCode
              }
              selectedOptions {
                name
                value
              }
            }
          }
        }
   		 						}
            }
          }
          attributes {
            key
            value
          }
        }
      }
    }
    attributes {
      key
      value
    }
    cost {
      totalAmount {
        amount
        currencyCode
      }
      subtotalAmount {
        amount
        currencyCode
      }
      totalTaxAmount {
        amount
        currencyCode
      }
      totalDutyAmount {
        amount
        currencyCode
      }
    }
    buyerIdentity {
      email
      phone
      customer {
        id
      }
      countryCode
      deliveryAddressPreferences {
        ... on MailingAddress {
          address1
          address2
          city
          provinceCode
          countryCodeV2
          zip
        }
      }
    }
  }
  }
}`

export const removeItem = `mutation cartLinesRemove($cartId: ID!, $lineIds: [ID!]!) {
  cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
 cart {
    id
    createdAt
    updatedAt
    lines(first: 30) {
      edges {
        node {
          id
          quantity
          merchandise {
            ... on ProductVariant {
              id
							title
              price {
								amount
							}
							    product {
     								id
      							title
										tags
                    metafield (namespace: "custom", key: "kickback") {
                      value
                    }
										description
										  images(first: 10) {
												edges {
													node {
														id
														url
														altText
													}
												}
											}
										        variants(first: 30) {
          edges {
            node {
              id
              price {
                amount
                currencyCode
              }
              selectedOptions {
                name
                value
              }
            }
          }
        }
   		 						}
            }
          }
          attributes {
            key
            value
          }
        }
      }
    }
    attributes {
      key
      value
    }
    cost {
      totalAmount {
        amount
        currencyCode
      }
      subtotalAmount {
        amount
        currencyCode
      }
      totalTaxAmount {
        amount
        currencyCode
      }
      totalDutyAmount {
        amount
        currencyCode
      }
    }
    buyerIdentity {
      email
      phone
      customer {
        id
      }
      countryCode
      deliveryAddressPreferences {
        ... on MailingAddress {
          address1
          address2
          city
          provinceCode
          countryCodeV2
          zip
        }
      }
    }
  }
  }
}`

export const updateQuantity = `mutation updateQuantity ($cartId: ID!, $lines: [CartLineUpdateInput!]!){
  cartLinesUpdate(
    cartId: $cartId,
    lines: $lines
  ) {
    cart {
    id
    createdAt
    updatedAt
    lines(first: 30) {
      edges {
        node {
          id
          quantity
          merchandise {
            ... on ProductVariant {
              id
							title
              price {
								amount
							}
							    product {
     								id
      							title
										tags
                    metafield (namespace: "custom", key: "kickback") {
                      value
                    }
										description
										  images(first: 10) {
												edges {
													node {
														id
														url
														altText
													}
												}
											}
										        variants(first: 30) {
          edges {
            node {
              id
              price {
                amount
                currencyCode
              }
              selectedOptions {
                name
                value
              }
            }
          }
        }
   		 		}
            }
          }
          attributes {
            key
            value
          }
        }
      }
    }
    attributes {
      key
      value
    }
    cost {
      totalAmount {
        amount
        currencyCode
      }
      subtotalAmount {
        amount
        currencyCode
      }
      totalTaxAmount {
        amount
        currencyCode
      }
      totalDutyAmount {
        amount
        currencyCode
      }
    }
    buyerIdentity {
      email
      phone
      customer {
        id
      }
      countryCode
      deliveryAddressPreferences {
        ... on MailingAddress {
          address1
          address2
          city
          provinceCode
          countryCodeV2
          zip
        }
      }
    }
  }
  userErrors {
    code
    field
    message
  }
  }
}
`

export const initEmptyCart = `mutation {
  cartCreate(input: {}) {
    cart {
      id
      createdAt
      updatedAt
    }
  }
}
`

export const createCart = `mutation($cartInput: CartInput!) {
  cartCreate(input: $cartInput) {
 cart {
    id
    createdAt
    updatedAt
    lines(first: 30) {
      edges {
        node {
          id
          quantity
          merchandise {
            ... on ProductVariant {
              id
							title
              price {
								amount
							}
							    product {
     								id
      							title
										tags
                    metafield (namespace: "custom", key: "kickback") {
                      value
                    }
										description
										  images(first: 10) {
												edges {
													node {
														id
														url
														altText
													}
												}
											}
										        variants(first: 30) {
          edges {
            node {
              id
              price {
                amount
                currencyCode
              }
              selectedOptions {
                name
                value
              }
            }
          }
        }
   		 						}
            }
          }
          attributes {
            key
            value
          }
        }
      }
    }
    attributes {
      key
      value
    }
    cost {
      totalAmount {
        amount
        currencyCode
      }
      subtotalAmount {
        amount
        currencyCode
      }
      totalTaxAmount {
        amount
        currencyCode
      }
      totalDutyAmount {
        amount
        currencyCode
      }
    }
    buyerIdentity {
      email
      phone
      customer {
        id
      }
      countryCode
      deliveryAddressPreferences {
        ... on MailingAddress {
          address1
          address2
          city
          provinceCode
          countryCodeV2
          zip
        }
      }
    }
  }
  }
}
`

export const updateBuyer = `cart {
  id
  createdAt
  updatedAt
  lines(first: 30) {
    edges {
      node {
        id
        quantity
        merchandise {
          ... on ProductVariant {
            id
            title
                product {
                   id
                  title
                  tags
                  metafield (namespace: "custom", key: "kickback") {
                    value
                  }
                  description
                    images(first: 10) {
                      edges {
                        node {
                          id
                          url
                          altText
                        }
                      }
                    }
                          variants(first: 30) {
        edges {
          node {
            id
            price {
              amount
              currencyCode
            }
            selectedOptions {
              name
              value
            }
          }
        }
      }
                  }
          }
        }
        attributes {
          key
          value
        }
      }
    }
  }
  attributes {
    key
    value
  }
  cost {
    totalAmount {
      amount
      currencyCode
    }
    subtotalAmount {
      amount
      currencyCode
    }
    totalTaxAmount {
      amount
      currencyCode
    }
    totalDutyAmount {
      amount
      currencyCode
    }
  }
  buyerIdentity {
    email
    phone
    customer {
      id
    }
    countryCode
    deliveryAddressPreferences {
      ... on MailingAddress {
        address1
        address2
        city
        provinceCode
        countryCodeV2
        zip
      }
    }
  }
}`

export const getCustomerTeam = `query GetCustomers($tag: String!) {
  customers(first: 10, query: $tag) {
    edges {
      node {
        id
				metafields(first:10) {
					edges {
						node {
							value
							key
						}
					}
				}
      }
    }
  }
}
`

// export const getCheckoutURL = `mutation checkoutCreate($input: CheckoutCreateInput!) {
//   checkoutCreate(input: $input) {
//     checkout {
//       id
// 			webUrl
// 			paymentDue {
// 				amount
// 			}
//     }
//     checkoutUserErrors {
//     	message
//     }
//   }
// }`

export const resetPasswordMutation = `mutation customerRecover($email: String!) {
  customerRecover(email: $email) {
    customerUserErrors {
      message
    }
    userErrors {
      field
      message
    }
  }
}`

export const faqQuery = `{
  metaobjects(type: "faq", first: 20) {
    edges {
      node {
        fields {
          key
          value
        }
      }
    }
  }
}`

export const coverImageQuery = `{
  metaobjects(type: "hur_det_fungerar_omslagsbild", first: 1) {
    edges {
      node {
        fields {
          reference {
            ... on MediaImage {
              image {
                url
              }
            }
          }
          key
          value
        }
      }
    }
  }
}`

export const howItWorksBlocksQuery = `{
  metaobjects(type: "how_it_works_blocks", first: 2) {
    edges {
      node {
        fields {
          reference {
            ... on MediaImage {
              image {
                url
              }
            }
          }
          key
          value
        }
      }
    }
  }
}`

export const holidayKitQuery = `{
  metaobjects(type: "julkit", first: 1) {
    edges {
      node {
        fields {
          reference {
            ... on MediaImage {
              image {
                url
              }
            }
          }
          key
          value
        }
      }
    }
  }
}`

export const holidayKitAdvertisementQuery = `{
  metaobjects(type: "julkit_annons", first: 1) {
    edges {
      node {
        fields {
          reference {
            ... on MediaImage {
              image {
                url
              }
            }
          }
          key
          value
        }
      }
    }
  }
}`

export const startInfoFoundation = `{
  metaobjects(type: "foundation_start", first: 1) {
    edges {
      node {
        fields {
          reference {
            ... on MediaImage {
              image {
                url
              }
            }
          }
          key
          value
        }
      }
    }
  }
}`

export const firstInfoFoundation = `{
  metaobjects(type: "foundation_first_information", first: 1) {
    edges {
      node {
        fields {
          reference {
            ... on MediaImage {
              image {
                url
              }
            }
          }
          key
          value
        }
      }
    }
  }
}`

export const secondInfoFoundation = `{
  metaobjects(type: "foundation_second_information", first: 1) {
    edges {
      node {
        fields {
          reference {
            ... on MediaImage {
              image {
                url
              }
            }
          }
          key
          value
        }
      }
    }
  }
}`

export const quoteBlockFoundation = `{
  metaobjects(type: "foundation_quote_block", first: 1) {
    edges {
      node {
        fields {
          reference {
            ... on MediaImage {
              image {
                url
              }
            }
          }
          key
          value
        }
      }
    }
  }
}`

export const newMenuCategories = `{
  metaobjects(type: "meny_kategorier", first: 1) {
    edges {
      node {
        fields {
          reference {
            ... on MediaImage {
              image {
                url
              }
            }
          }
          key
          value
        }
      }
    }
  }
}`

export const menuOptions = `{
  metaobjects(type: "meny_produkter", first: 1) {
    edges {
      node {
        fields {
          reference {
            ... on MediaImage {
              image {
                url
              }
            }
          }
          key
          value
        }
      }
    }
  }
}`

export const framesForFrameModals = `{
  metaobjects(type: "rambilder_for_ram_valjare", first: 4) {
    edges {
      node {
        fields {
          reference {
            ... on MediaImage {
              image {
                url
              }
            }
          }
          key
          value
        }
      }
    }
  }
}`

export const getKickbackLevels = `{
  metaobjects(type: "kickback_levels", first: 1) {
    edges {
      node {
        fields {
          reference {
            ... on MediaImage {
              image {
                url
              }
            }
          }
          key
          value
        }
      }
    }
  }
}`

export const categoriesForCategoryGrid = `{
  metaobjects(type: "skapa_sjalv_kategorier", first: 10) {
    edges {
      node {
        fields {
          reference {
            ... on MediaImage {
              image {
                url
              }
            }
          }
          key
          value
        }
      }
    }
  }
}`

export const weAreBlockQuery = `{
  metaobjects(type: "we_are", first: 1) {
    edges {
      node {
        fields {
          reference {
            ... on MediaImage {
              image {
                url
              }
            }
          }
          key
          value
        }
      }
    }
  }
}`

export const weAreBlockNumbersQuery = `{
  metaobjects(type: "we_are_numbers", first: 4) {
    edges {
      node {
        fields {
          reference {
            ... on MediaImage {
              image {
                url
              }
            }
          }
          key
          value
        }
      }
    }
  }
}`

export const aboutUsHtmlContent = `query MyQuery {
  article(id: "gid://shopify/Article/733438935389") {
    title
    contentHtml
  }
}`

export const productPageHtmlContent = `query MyQuery {
  article(id: "gid://shopify/Article/733439426909") {
    title
    contentHtml
  }
}`

export const faqHtmlContent = `{
  articles(first: 30, query: "FAQ") {
    edges {
      node {
        contentHtml
        title
      }
    }
  }
}`

export const howItWorksHtmlContent = `{
  articles(first: 30, query: "Hur det fungerar") {
    edges {
      node {
        contentHtml
        title
        image {
          originalSrc
        }
      }
    }
  }
}`

export const reviewTextHtmlContent = `{
  articles(first: 30, query: "Omdömen textcontent") {
    edges {
      node {
        contentHtml
        title
        image {
          originalSrc
        }
      }
    }
  }
}`

export const reviewsQuery = `{
  metaobjects(type: "omdome", first: 10) {
    edges {
      node {
        fields {
          reference {
            ... on MediaImage {
              image {
                url
              }
            }
          }
          key
          value
        }
      }
    }
  }
}`


export const frameModalHtmlContent = `query MyQuery {
  article(id: "gid://shopify/Article/733450207581") {
    title
    contentHtml
  }
}`

export const getStyleSettingsQuery = `{
  metaobjects(type: "customer_style_settings", first: 1) {
    edges {
      node {
        fields {
          reference {
            ... on MediaImage {
              image {
                url
              }
            }
          }
          key
          value
        }
      }
    }
  }
}`

