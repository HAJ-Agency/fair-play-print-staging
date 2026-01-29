let Client = require("ssh2-sftp-client");

const express = require("express");
const cors = require("cors");

const app = express();

const multer = require("multer");
const fetch = (...args) => import("node-fetch").then(({ default: fetch }) => fetch(...args));
const axios = require("axios");
const FormData = require("form-data");

const xml = require("xml2js");
const fs = require("fs");

const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

require("dotenv").config();
app.use(cors());
app.use(express.json());

const port = process.env.PORT || 3000;

const server = app.listen(port, (error) => {
  if (error) {
    // This line is only reachable in Express 5, but not in Express 4.
    console.error("Failed to start server (Express 5)");
    throw error;
  }
});

server.keepAliveTimeout = 15 * 1000;
server.headersTimeOut = 16 * 1000;

const associatedTeamsURL = process.env.ASSOCIATED_TEAMS;
const allTeamsURL = process.env.ALL_TEAMS;
const getOrdersURL = process.env.GET_ORDERS;
const updateSellGoalURL = process.env.UPDATE_SELLGOAL;
const updateMetafieldURL = process.env.UPDATE_METAFIELD;
const updateCustomerURL = process.env.UPDATE_CUSTOMER;
const updateCustomerAdminURL = process.env.UPDATE_CUSTOMER_ADMIN;
const getCustomerURL = process.env.GET_CUSTOMER;
const createCustomerURL = process.env.CREATE_CUSTOMER;
const deleteCustomerURL = process.env.DELETE_CUSTOMER;
const deleteMemberURL = process.env.DELETE_MEMBER;
const uploadImageURL = process.env.FILE_UPLOAD;
const exaktaFtpPwd = process.env.FTP_PWD;
const exaktaFtpUser = process.env.FTP_USER;
const exaktFtpHost = process.env.FTP_HOST;
const printessServiceToken = process.env.PRINTESS_SERVICE_TOKEN;
const webhookOrderURL = process.env.WEBHOOK_ORDER;
const storeFrontToken = process.env.SHOPIFY_STOREFRONT_TOKEN;
const ftpUploadURL = process.env.FTP_UPLOAD;
const styleSettingsURL = process.env.STYLE_URL;

const Shopify = require("shopify-api-node");
const { forEach, filter } = require("lodash");

const shopify = new Shopify({
  shopName: process.env.NAME,
  apiKey: process.env.API_KEY,
  password: process.env.API_PASSWORD,
});

app.get("/", async (req, res) => {
  res.status(500).json({ message: "You're not supposed to be here..!." });
});

app.post("/dev", async (req, res) => {
  const input = req.body;
  res.status(200).json({
    message: {
      "allTeamsUrl": allTeamsURL,
      "vite": process.env.ALL_TEAMS
    },
  });
});

// TESTING ENDPOINT
app.post(webhookOrderURL, async (req, res) => {
  const input = req.body;
  if (!input) return;

  //Printess pdf production
  function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  async function postJson(url, token, model) {
    return await fetch(url, {
      method: "POST",
      mode: "cors",
      cache: "no-cache",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
      redirect: "follow",
      referrerPolicy: "no-referrer",
      body: JSON.stringify(model),
    });
  }

  async function sendToProduction(token, templateNameOrSaveToken) {
    const model = {
      templateName: templateNameOrSaveToken,
      origin: "YOUR PRODUCTION SYSTEM NAME",
      outputSettings: {
        dpi: 300,
      },
    };
    const response = await postJson("https://api.printess.com/production/produce", token, model);

    return response;
  }

  async function getStatus(token, jobId) {
    const model = { jobId: jobId };
    const response = await postJson("https://api.printess.com/production/status/get", token, model);

    if (!response.ok) {
      throw new Error(`Cannot retrieve status: ${response.statusText} (statusCode=${response.status})`);
    }

    const apiStatus = await response.json();

    return apiStatus;
  }

  async function producePdf(token, templateNameOrSaveToken) {
    const produceResponse = await sendToProduction(token, templateNameOrSaveToken);

    if (!produceResponse.ok) {
      const errorMessage = await produceResponse.text();
      throw new Error("Cannot produce pdf error=" + errorMessage + ", statusCode=" + produceResponse.status);
    }

    const produceJson = await produceResponse.json();
    const jobId = produceJson.jobId;
    const statusModel = { jobId: jobId };

    let isFinished = false;
    let status;

    do {
      status = await getStatus(token, jobId);
      isFinished = status.isFinalStatus;

      if (!isFinished) {
        await sleep(1000);
      }
    } while (!isFinished);

    if (status.isSuccess) {
      const pdfs = Object.keys(status.result.r).map((key) => ({ document: key, url: status.result.r[key] }));

      for (const document of pdfs) {
        return document.url;
      }

      // this handles picture output (png, jpg, tif) if you set output type
      if (status.result.p) {
        for (let i = 0; i < status.result.p.length; i++) {
          const distributionFile = status.result.p[i];
          window.open(distributionFile.u, "_blank");
        }
      }
    } else {
      alert("Cannot render pdf: " + status.errorDetails);
    }
  }

  //Printess pdf production
  const noFramesInOrdinaryItems = async (item) => {
    if (!item) return;

    const getProductQuery = `query {
         node(id: "gid://shopify/Product/${item.product_id}") {
           id
           ... on Product {
             title
             tags
           }
         }
       }`;

    const getVariantQuery = `{
         productVariant(id: "gid://shopify/ProductVariant/${item.variant_id}") {
           metafields(first: 10) {
             edges {
               node {
                 key
                 value
               }
             }
           }
         }
       }`;

    const productData = await shopify.graphql(getProductQuery);
    const variantData = await shopify.graphql(getVariantQuery);

    if (!productData) return;

    let tempToken;
    let tempPdfUrl;
    let pictufyPdfUrl;

    if (item.properties.length) {
      tempToken = item.properties[0].value;
      tempPdfUrl = await producePdf(printessServiceToken, tempToken);
    }

    pictufyPdfUrl = variantData.productVariant.metafields.edges[0]?.node.value;

    const tags = productData.node.tags;

    if (tags.includes("posters") && tags.includes("skapa-sjalv")) {
      return {
        sourceItemId: item.id,
        sku: item.sku,
        quantity: item.quantity,
        description: item.title,
        unitWeight: "",
        components: {
          path: tempPdfUrl ? tempPdfUrl : "Pictufy PDF url",
          colorPrint: "true",
          paperstock: "Multi Design 200g",
        },
      };
    }

    if (tags.includes("posters") && !tags.includes("skapa-sjalv")) {
      return {
        sourceItemId: item.id,
        sku: item.sku,
        quantity: item.quantity,
        description: item.title,
        unitWeight: "",
        components: {
          path: pictufyPdfUrl ? pictufyPdfUrl : "Pictufy PDF url",
          colorPrint: "true",
          paperstock: "Multi Design 200g",
        },
      };
    }

    if (tags.includes("canvas") && tags.includes("skapa-sjalv")) {
      return {
        sourceItemId: item.id,
        sku: item.sku,
        quantity: item.quantity,
        description: item.title,
        unitWeight: "",
        components: {
          path: tempPdfUrl ? tempPdfUrl : "Pictufy PDF url",
          colorPrint: "true",
          paperstock: "Multi Design 200g",
        },
      };
    }

    if (tags.includes("canvas") && !tags.includes("skapa-sjalv")) {
      return {
        sourceItemId: item.id,
        sku: item.sku,
        quantity: item.quantity,
        description: item.title,
        unitWeight: "",
        components: {
          path: pictufyPdfUrl ? pictufyPdfUrl : "Pictufy PDF url",
          colorPrint: "true",
          paperstock: "Multi Design 200g",
        },
      };
    }

    if (tags.includes("muggar")) {
      return {
        sourceItemId: item.id,
        sku: item.sku,
        quantity: item.quantity,
        description: item.title,
        components: {
          path: tempPdfUrl ? tempPdfUrl : "Pictufy PDF url",
          color: item.variant_title,
        },
      };
    }

    if (tags.includes("vykort")) {
      return {
        sourceItemId: item.id,
        sku: item.sku,
        quantity: item.quantity,
        description: item.title,
        unitWeight: "",
        components: {
          path: tempPdfUrl ? tempPdfUrl : "Pictufy PDF url",
          colorPrint: "true",
          duplex: "true",
          paperstock: "Silk 250g",
        },
      };
    }

    if (tags.includes("kalender")) {
      return {
        sourceItemId: item.id,
        sku: item.sku,
        quantity: item.quantity,
        description: item.title,
        barcode: "",
        unitWeight: "",
        components: {
          path: tempPdfUrl ? tempPdfUrl : "Pictufy PDF url",
          pages: "13",
          paperstock: "Silk 250g",
        },
      };
    }
  };

  const addFramesToStockItems = async (item) => {
    if (!item) return;

    const getProductQuery = `query {
         node(id: "gid://shopify/Product/${item.product_id}") {
           id
           ... on Product {
             title
             tags
           }
         }
       }`;

    const productData = await shopify.graphql(getProductQuery);

    if (!productData) return;

    const tags = productData.node.tags;

    if (tags.includes("ramar")) {
      return {
        code: item.sku,
        quantity: item.quantity,
      };
    }
  };

  try {
    const items = await Promise.all(input.line_items.map(noFramesInOrdinaryItems));
    const stockItems = await Promise.all(input.line_items.map(addFramesToStockItems));
    const fullOrderName = input.name;
    const removedFirstCharOrderName = fullOrderName.substring(1);
    const gqlId = input.admin_graphql_api_id;
    const fullNote = input.note;

    let teamName;

    if (fullNote) {
      const splitNote = fullNote.split("/");
      if (splitNote) {
        teamName = splitNote[0];
      }
    }

    const obj = {
      order: {
        orderData: {
          sourceOrderId: `FPP${removedFirstCharOrderName}`,
          customerName: input.customer.first_name,
          items: items.filter(Boolean),
          stockItems: stockItems.filter(Boolean),
          shipments: {
            alias: "dhlservicepointb2c-se",
            shipTo: {
              firstName: input.shipping_address.first_name,
              lastName: input.shipping_address.last_name,
              companyName: "",
              address1: input.shipping_address.address1,
              address2: input.shipping_address.address2,
              town: input.shipping_address.city,
              postcode: input.shipping_address.zip,
              phone: input.shipping_address.phone,
              isoCountry: input.shipping_address.country_code,
              email: input.email,
            },
          },
        },
      },
    };

    const addTagToOrder = async (id, tags) => {
      const tagInput = {
        id: id,
        tags: tags,
      };

      const addTagsMutationQuery = `mutation addTags($id: ID!, $tags: [String!]!) {
            tagsAdd(id: $id, tags: $tags) {
              node {
                id
              }
              userErrors {
                message
              }
            }
          }`;

      const response = await shopify.graphql(addTagsMutationQuery, tagInput);
    };

    if (gqlId && teamName) {
      addTagToOrder(gqlId, teamName);
    }

    const builder = new xml.Builder();
    const newXml = builder.buildObject(obj);
    const localFilePath = `${input.name}-order.xml`;
    const remoteFilePath = `-input/${input.name}-order.xml`;

    fs.writeFile(localFilePath, newXml, async (err) => {
      if (err) {
        console.error("Error writing XML file:", err);
        return res.status(500).json({ message: "Failed to save XML file" });
      } else {
        console.log("XML file created.");
      }

      const config = {
        host: exaktFtpHost,
        port: 22,
        username: exaktaFtpUser,
        password: exaktaFtpPwd,
      };

      let sftp = new Client("exakta-client");

      sftp
        .connect(config)
        .then(() => {
          let local = fs.createReadStream(localFilePath);
          return sftp.put(local, remoteFilePath);
        })
        .then(() => {
          return sftp.end();
          //  fs.promises.unlink(localFilePath);
          //  fs.unlink(localFilePath);
        })
        .catch((error) => {
          console.error("FTP connection error:", error);
        });
    });
  } catch (error) {
    console.error("Error processing the request:", error);
    res.status(500).json({ message: "An error occurred while processing the order" });
  }
});

// USE THIS FUNCTION TO CONFIRM USER ACCESS ON ENDPOINTS
const confirmAccess = async (token) => {
  const query = `      
   query {
     customer(customerAccessToken: "${token}") {
       id
       email
       firstName
     }
   }
   `;

  const response = await fetch("https://002a7a.myshopify.com/api/2024-01/graphql.json", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": storeFrontToken,
    },
    body: JSON.stringify({ query }),
  });

  json = await response.json();

  if (!json.data.customer) {
    return { access: false };
  } else {
    return { access: true };
  }
};

// ENDPOINTS
app.post("/search", async (req, res) => {
  const query = req.body.query;

  res.json({ queryFromBackend: query });
});

app.post(deleteMemberURL, async (req, res) => {
  const token = req.headers.authorization;
  const deleted = req.body.index;
  const metaOwnerId = req.body.ownerId;

  const access = await confirmAccess(token);

  if (!access.access) return res.status(403).json({ access: "Access denied" });

  const updateMetaQuery = `mutation metafieldsSet($metafields: [MetafieldsSetInput!]!) {
    metafieldsSet(metafields: $metafields) {
      metafields {
        key
        value
      }
      userErrors {
        field
        message
      }
    }
 }
 `;

  const adminQuery = `{
    customer(id: "${metaOwnerId}") {
       phone
       email
      metafields(first: 15) {
        edges {
          node {
            key
            value
            id
          }
        }
      }
    }
  }`;

  const adminInfo = await shopify.graphql(adminQuery);
  if (!adminInfo) return;
  const metaFields = adminInfo.customer.metafields.edges.filter((curr) => curr.node.key === "memberLinks");
  const memberMetaField = adminInfo.customer.metafields.edges.filter((curr) => curr.node.key === "members");
  const oldMemberLinks = JSON.parse(metaFields[0].node.value);
  const oldMembers = JSON.parse(memberMetaField[0].node.value);
  const newMemberLinks = oldMemberLinks.splice(deleted, 1);
  const newMembers = oldMembers.splice(deleted, 1);
  const metafieldsToUpdate = [];
  if (newMemberLinks) {
    metafieldsToUpdate.push({
      key: "memberLinks",
      ownerId: metaOwnerId,
      value: JSON.stringify(oldMemberLinks),
      namespace: "myTeam",
      type: "list.single_line_text_field",
    });
  }
  if (newMembers) {
    metafieldsToUpdate.push({
      key: "members",
      ownerId: metaOwnerId,
      value: JSON.stringify(oldMembers),
      namespace: "myTeam",
      type: "list.single_line_text_field",
    });
  }
  const input = {
    metafields: metafieldsToUpdate,
  };
  const updatedMeta = await shopify.graphql(updateMetaQuery, input);
  res.json({ updatedMeta });
});

app.post(uploadImageURL, upload.single("image"), async (req, res) => {
  const token = req.headers.authorization;
  const image = req.file;
  const metaOwnerId = req.body.id;
  const imageType = req.body.imageType;

  const access = await confirmAccess(token);

  if (!access.access) return res.status(403).json({ access: "Access denied" });

  if (!image) return;

  const startUploadQuery = `mutation stagedUploadsCreate($input: [StagedUploadInput!]!) {
     stagedUploadsCreate(input: $input) {
       stagedTargets {
         url
         resourceUrl
         parameters {
           name
           value
         }
       }
     }
   }`;

  const createFileQuery = `mutation fileCreate($files: [FileCreateInput!]!) {
    fileCreate(files: $files) {
      files {
        alt
        id
        preview {
          image {
            url
          }
        }
        createdAt
      }
    }
  }`;

  const updateMetaQuery = `mutation metafieldsSet($metafields: [MetafieldsSetInput!]!) {
    metafieldsSet(metafields: $metafields) {
      metafields {
        key
        value
      }
      userErrors {
        field
        message
      }
    }
 }
 `;

  const input = {
    input: [
      {
        filename: image.originalname,
        mimeType: image.mimetype,
        httpMethod: "POST",
        resource: "IMAGE",
      },
    ],
  };

  const startUpload = await shopify.graphql(startUploadQuery, input);

  const form = new FormData();

  const uploadFileToStorage = async () => {
    form.append("Content-Type", startUpload.stagedUploadsCreate.stagedTargets[0].parameters[0].value);
    form.append("success_action_status", startUpload.stagedUploadsCreate.stagedTargets[0].parameters[1].value);
    form.append("acl", startUpload.stagedUploadsCreate.stagedTargets[0].parameters[2].value);
    form.append("key", startUpload.stagedUploadsCreate.stagedTargets[0].parameters[3].value);
    form.append("x-goog-date", startUpload.stagedUploadsCreate.stagedTargets[0].parameters[4].value);
    form.append("x-goog-credential", startUpload.stagedUploadsCreate.stagedTargets[0].parameters[5].value);
    form.append("x-goog-algorithm", startUpload.stagedUploadsCreate.stagedTargets[0].parameters[6].value);
    form.append("x-goog-signature", startUpload.stagedUploadsCreate.stagedTargets[0].parameters[7].value);
    form.append("policy", startUpload.stagedUploadsCreate.stagedTargets[0].parameters[8].value);
    form.append("file", image.buffer);

    const headers = {
      ...form.getHeaders(),
    };

    await axios
      .post("https://shopify-staged-uploads.storage.googleapis.com/", form, { headers })
      .then(function (response) {
        console.log(response);
      })
      .catch(function (error) {
        console.log(error);
      });
    putFileOnShopify();
  };

  uploadFileToStorage();

  const putFileOnShopify = async () => {
    const resourceUrl = startUpload.stagedUploadsCreate.stagedTargets[0].resourceUrl;

    const inputFile = {
      files: {
        alt: "fallback text fairplay image",
        contentType: "IMAGE",
        originalSource: resourceUrl,
      },
    };

    const createNewShopifyFile = await shopify.graphql(createFileQuery, inputFile);

    const updateProfilePicInput = {
      metafields: [
        {
          key: imageType === "profilePic" ? "profilePic" : "background_image",
          ownerId: metaOwnerId,
          value: createNewShopifyFile.fileCreate.files[0].id,
          namespace: imageType === "profilePic" ? "myTeam" : "custom",
          type: "file_reference",
        },
      ],
    };

    const changeTheProfilePic = await shopify.graphql(updateMetaQuery, updateProfilePicInput);
    res.json({ changeTheProfilePic, resourceUrl, imagetype: imageType });
  };
});

// app.post(webhookOrderURL, async (req, res) => {
//   const input = req.body;
//   if (!input) return;

//   res.status(200).json({ message: "Webhook received" });

//   //Printess pdf production
//   function sleep(ms) {
//     return new Promise((resolve) => setTimeout(resolve, ms));
//   }

//   async function postJson(url, token, model) {
//     return await fetch(url, {
//       method: "POST",
//       mode: "cors",
//       cache: "no-cache",
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: "Bearer " + token,
//       },
//       redirect: "follow",
//       referrerPolicy: "no-referrer",
//       body: JSON.stringify(model),
//     });
//   }

//   async function sendToProduction(token, templateNameOrSaveToken) {
//     const model = {
//       templateName: templateNameOrSaveToken,
//       origin: "YOUR PRODUCTION SYSTEM NAME",
//       outputSettings: {
//         dpi: 300,
//       },
//     };
//     const response = await postJson("https://api.printess.com/production/produce", token, model);

//     return response;
//   }

//   async function getStatus(token, jobId) {
//     const model = { jobId: jobId };
//     const response = await postJson("https://api.printess.com/production/status/get", token, model);

//     if (!response.ok) {
//       throw new Error(`Cannot retrieve status: ${response.statusText} (statusCode=${response.status})`);
//     }

//     const apiStatus = await response.json();

//     return apiStatus;
//   }

//   async function producePdf(token, templateNameOrSaveToken) {
//     const produceResponse = await sendToProduction(token, templateNameOrSaveToken);

//     if (!produceResponse.ok) {
//       const errorMessage = await produceResponse.text();
//       throw new Error("Cannot produce pdf error=" + errorMessage + ", statusCode=" + produceResponse.status);
//     }

//     const produceJson = await produceResponse.json();
//     const jobId = produceJson.jobId;
//    //  const statusModel = { jobId: jobId };

//     let isFinished = false;
//     let status;

//     do {
//       status = await getStatus(token, jobId);
//       isFinished = status.isFinalStatus;

//       if (!isFinished) {
//         await sleep(1000);
//       }
//     } while (!isFinished);

//     if (status.isSuccess) {
//       const pdfs = Object.keys(status.result.r).map((key) => ({ document: key, url: status.result.r[key] }));

//       for (const document of pdfs) {
//         return document.url;
//       }

//       // this handles picture output (png, jpg, tif) if you set output type
//       if (status.result.p) {
//         for (let i = 0; i < status.result.p.length; i++) {
//           const distributionFile = status.result.p[i];
//           window.open(distributionFile.u, "_blank");
//         }
//       }
//     } else {
//       alert("Cannot render pdf: " + status.errorDetails);
//     }
//   }

//   //Printess pdf production
//   const noFramesInOrdinaryItems = async (item) => {
//     if (!item) return;

//     const getProductQuery = `query {
//          node(id: "gid://shopify/Product/${item.product_id}") {
//            id
//            ... on Product {
//              title
//              tags
//            }
//          }
//        }`;

//     const getVariantQuery = `{
//          productVariant(id: "gid://shopify/ProductVariant/${item.variant_id}") {
//            metafields(first: 10) {
//              edges {
//                node {
//                  key
//                  value
//                }
//              }
//            }
//          }
//        }`;

//     const productData = await shopify.graphql(getProductQuery);

//     const variantData = await shopify.graphql(getVariantQuery);

//     if (!productData) return;

//     let tempToken;
//     let tempPdfUrl;
//     let pictufyPdfUrl;

//     if (item.properties.length) {
//       tempToken = item.properties[0].value;
//       tempPdfUrl = await producePdf(printessServiceToken, tempToken);
//     }

//     pictufyPdfUrl = variantData.productVariant.metafields.edges[0]?.node.value;

//     const tags = productData.node.tags;

//     if (tags.includes("posters") && tags.includes("skapa-sjalv")) {
//       return {
//         sourceItemId: item.id,
//         sku: item.sku,
//         quantity: item.quantity,
//         description: item.title,
//         unitWeight: "",
//         components: {
//           path: tempPdfUrl ? tempPdfUrl : "Pictufy PDF url",
//           colorPrint: "true",
//           paperstock: "Multi Design 200g",
//         },
//       };
//     }

//     if (tags.includes("posters") && !tags.includes("skapa-sjalv")) {
//       return {
//         sourceItemId: item.id,
//         sku: item.sku,
//         quantity: item.quantity,
//         description: item.title,
//         unitWeight: "",
//         components: {
//           path: pictufyPdfUrl ? pictufyPdfUrl : "Pictufy PDF url",
//           colorPrint: "true",
//           paperstock: "Multi Design 200g",
//         },
//       };
//     }

//     if (tags.includes("canvas") && tags.includes("skapa-sjalv")) {
//       return {
//         sourceItemId: item.id,
//         sku: item.sku,
//         quantity: item.quantity,
//         description: item.title,
//         unitWeight: "",
//         components: {
//           path: tempPdfUrl ? tempPdfUrl : "Pictufy PDF url",
//           colorPrint: "true",
//           paperstock: "Multi Design 200g",
//         },
//       };
//     }

//     if (tags.includes("canvas") && !tags.includes("skapa-sjalv")) {
//       return {
//         sourceItemId: item.id,
//         sku: item.sku,
//         quantity: item.quantity,
//         description: item.title,
//         unitWeight: "",
//         components: {
//           path: pictufyPdfUrl ? pictufyPdfUrl : "Pictufy PDF url",
//           colorPrint: "true",
//           paperstock: "Multi Design 200g",
//         },
//       };
//     }

//     if (tags.includes("muggar")) {
//       return {
//         sourceItemId: item.id,
//         sku: item.sku,
//         quantity: item.quantity,
//         description: item.title,
//         components: {
//           path: tempPdfUrl ? tempPdfUrl : "Pictufy PDF url",
//           color: item.variant_title,
//         },
//       };
//     }

//     if (tags.includes("vykort")) {
//       return {
//         sourceItemId: item.id,
//         sku: item.sku,
//         quantity: item.quantity,
//         description: item.title,
//         unitWeight: "",
//         components: {
//           path: tempPdfUrl ? tempPdfUrl : "Pictufy PDF url",
//           colorPrint: "true",
//           duplex: "true",
//           paperstock: "Silk 250g",
//         },
//       };
//     }

//     if (tags.includes("kalender")) {
//       return {
//         sourceItemId: item.id,
//         sku: item.sku,
//         quantity: item.quantity,
//         description: item.title,
//         barcode: "",
//         unitWeight: "",
//         components: {
//           path: tempPdfUrl ? tempPdfUrl : "Pictufy PDF url",
//           pages: "13",
//           paperstock: "Silk 250g",
//         },
//       };
//     }
//   };

//   const addFramesToStockItems = async (item) => {
//     if (!item) return;

//     const getProductQuery = `query {
//          node(id: "gid://shopify/Product/${item.product_id}") {
//            id
//            ... on Product {
//              title
//              tags
//            }
//          }
//        }`;

//     const productData = await shopify.graphql(getProductQuery);

//     if (!productData) return;

//     const tags = productData.node.tags;

//     if (tags.includes("ramar")) {
//       return {
//         code: item.sku,
//         quantity: item.quantity,
//       };
//     }
//   };

//   try {
//     const items = await Promise.all(input.line_items.map(noFramesInOrdinaryItems));
//     const stockItems = await Promise.all(input.line_items.map(addFramesToStockItems));
//     const fullOrderName = input.name;
//     const removedFirstCharOrderName = fullOrderName.substring(1);
//     const gqlId = input.admin_graphql_api_id;
//     const fullNote = input.note;

//     let teamName;

//     if (fullNote) {
//       const splitNote = fullNote.split("/");
//       if (splitNote) {
//         teamName = splitNote[0];
//       }
//     }

//     const obj = {
//       order: {
//         orderData: {
//           sourceOrderId: `FPP${removedFirstCharOrderName}`,
//           customerName: input.customer.first_name,
//           items: items.filter(Boolean),
//           stockItems: stockItems.filter(Boolean),
//           shipments: {
//             alias: "dhlservicepointb2c-se",
//             shipTo: {
//               firstName: input.shipping_address.first_name,
//               lastName: input.shipping_address.last_name,
//               companyName: "",
//               address1: input.shipping_address.address1,
//               address2: input.shipping_address.address2,
//               town: input.shipping_address.city,
//               postcode: input.shipping_address.zip,
//               phone: input.shipping_address.phone,
//               isoCountry: input.shipping_address.country_code,
//               email: input.email,
//             },
//           },
//         },
//       },
//     };

//     const addTagToOrder = async (id, tags) => {
//       const tagInput = {
//         id: id,
//         tags: tags,
//       };

//       const addTagsMutationQuery = `mutation addTags($id: ID!, $tags: [String!]!) {
//             tagsAdd(id: $id, tags: $tags) {
//               node {
//                 id
//               }
//               userErrors {
//                 message
//               }
//             }
//           }`;

//       const response = await shopify.graphql(addTagsMutationQuery, tagInput);
//     };

//     if (gqlId && teamName) {
//       addTagToOrder(gqlId, teamName);
//     }

//     const builder = new xml.Builder();
//     const newXml = builder.buildObject(obj);
//     const localFilePath = `${input.name}-order.xml`;
//     const remoteFilePath = `-input/${input.name}-order.xml`;

//     fs.writeFile(localFilePath, newXml, async (err) => {
//       if (err) {
//         return res.status(500).json({ message: "Failed to save XML file" });
//       }

//       const client = new Client();
//       client.ftp.verbose = true;

//       try {
//         await client.access({
//           host: exaktFtpHost,
//           user: exaktaFtpUser,
//           password: exaktaFtpPwd,
//         });

//         await client.uploadFrom(localFilePath, remoteFilePath);
//       } catch (err) {
//         throw err;
//       } finally {
//         await client.close();
//         fs.promises.unlink(localFilePath);
//         // res.status(200);
//       }
//     });
//   } catch (error) {
//     res.status(500).json({ message: "An error occurred while processing the order" });
//   }
// });

app.post(deleteCustomerURL, async (req, res) => {
  const customerId = req.body.id;

  const deleteQuery = `mutation customerDelete($input: CustomerDeleteInput!) {
    customerDelete(input: $input) {
      deletedCustomerId
      userErrors {
        field
        message
      }
    }
  }`;

  const input = {
    input: customerId,
  };

  const deletedCustomer = await shopify.graphql(deleteQuery, input);

  res.json({ deletedCustomer });
});

app.post(createCustomerURL, async (req, res) => {
  const token = req.headers.authorization;
  const newCustomer = req.body.input;
  const teamName = req.body.teamName;
  const teamSlug = req.body.teamSlug;

  const access = await confirmAccess(token);

  if (!access.access) return res.status(403).json({ access: "Access denied" });

  const createCustomer = `mutation customerCreate($input: CustomerInput!) {
    customerCreate(input: $input) {
      customer {
        email
        id
        tags
      }
      userErrors {
        field
        message
      }
    }
  }`;

  const generateURL = `mutation customerGenerateAccountActivationUrl($customerId: ID!) {
    customerGenerateAccountActivationUrl(customerId: $customerId) {
      accountActivationUrl
      userErrors {
        field
        message
      }
    }
  }`;

  const setTeamMetafields = `mutation setMetafield($metafields: [MetafieldsSetInput!]!) {
    metafieldsSet(metafields: $metafields) {
      metafields {
        id
        key
        value
      }
      userErrors {
        code
        message
      }
    }
  }
  `;

  const input = {
    input: newCustomer,
  };

  const createdCustomer = await shopify.graphql(createCustomer, input);

  if (!createdCustomer) return;
  const customerId = createdCustomer.customerCreate.customer.id;

  const metafieldInput = {
    metafields: [
      {
        key: "teamName",
        ownerId: customerId,
        value: teamName,
        namespace: "myTeam",
        type: "single_line_text_field",
      },
      {
        key: "slug",
        ownerId: customerId,
        value: teamSlug,
        namespace: "myTeam",
        type: "single_line_text_field",
      },
    ],
  };

  const createdTeamName = await shopify.graphql(setTeamMetafields, metafieldInput);

  const generateInput = {
    customerId: customerId,
  };

  const generateURLMutation = await shopify.graphql(generateURL, generateInput);

  res.json({ createdCustomer, customerId, generateURLMutation, createdTeamName });
});

app.post("/get-association-orders", async (req, res) => {
  const token = req.headers.authorization;
  const tag = req.body.tag;
  const associationTag = req.body.associationTag;

  const access = await confirmAccess(token);

  if (!access.access) return res.status(403).json({ access: "Access denied" });

  const getOrdersQuery = `query ($first: Int, $after: String) {
      orders(first: $first, after: $after) {
        edges {
          cursor
          node {
            id
            note
            subtotalPriceSet {
              presentmentMoney {
                amount
              }
            }
            lineItems(first: 20) {
              edges {
                node {
                  title
                  quantity
                  product {
                     tags
                     metafield (namespace: "custom", key: "kickback") {
                        value
                     }
                  }
                  variant {
                    id
                    title
                    price
                  }
                }
              }
            }
          }
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }`;

  let cursor = null;
  let hasNextPage = true;
  let allOrders = [];

  while (hasNextPage) {
    const variables = { first: 100, after: cursor };

    const response = await shopify.graphql(getOrdersQuery, variables);

    const orders = response.orders.edges.map((edge) => edge.node);
    allOrders = allOrders.concat(orders);

    hasNextPage = response.orders.pageInfo.hasNextPage;
    cursor = response.orders.pageInfo.endCursor;
  }

  let filteredOrders = [];

  for (let i = 0; i < allOrders.length; i++) {
    const singleOrder = allOrders[i];
    const orderNote = allOrders[i].note;
    if (orderNote) {
      const firstNote = orderNote.split("/")[0];
      if (firstNote === associationTag) {
        filteredOrders.push(singleOrder);
        console.log("Single Order: ", singleOrder);
      }
    }
  }
  const sum = filteredOrders.reduce((acc, order) => acc + parseFloat(order.subtotalPriceSet.presentmentMoney.amount), 0);

  const allKickbacks = filteredOrders.map((order) =>
    order.lineItems.edges.map((edge, index) => {
      if (edge.node.product && edge.node.product.metafield) {
        let sum;
        const kickbackValue = JSON.parse(edge.node.product.metafield.value);
        const price = edge.node.variant?.price;
        sum = Number(price) * Number("0." + kickbackValue[0]);
        return sum;
      }
    })
  );

  let sumOfKickback = 0;

  for (let i = 0; i < allKickbacks.length; i++) {
    for (let j = 0; j < allKickbacks[i].length; j++) {
      if (allKickbacks[i][j]) {
        sumOfKickback += allKickbacks[i][j];
      }
    }
  }

  res.json({ orders: filteredOrders, associationTag, sum, sumOfKickback });
});

app.post(getOrdersURL, async (req, res) => {
  const token = req.headers.authorization;
  const tag = req.body.tag;
  const associationTag = req.body.associationTag;

  const access = await confirmAccess(token);
  console.log("Access: ", access);

  if (!access.access) return res.status(403).json({ access: "Access denied" });

  const getOrdersQuery = `query ($first: Int, $after: String) {
      orders(first: $first, after: $after) {
        edges {
          cursor
          node {
            id
            note
            subtotalPriceSet {
              presentmentMoney {
                amount
              }
            }
            lineItems(first: 20) {
              edges {
                node {
                  title
                  quantity
                  product {
                     tags
                     metafield (namespace: "custom", key: "kickback") {
                        value
                     }
                  }
                  variant {
                    id
                    title
                    price
                  }
                }
              }
            }
          }
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }`;

  let cursor = null;
  let hasNextPage = true;
  let allOrders = [];

  while (hasNextPage) {
    const variables = { first: 100, after: cursor };

    const response = await shopify.graphql(getOrdersQuery, variables);

    const orders = response.orders.edges.map((edge) => edge.node);
    allOrders = allOrders.concat(orders);

    hasNextPage = response.orders.pageInfo.hasNextPage;
    cursor = response.orders.pageInfo.endCursor;
  }

  // Fortsätt här. Här behöver vi ändra eller se till så att föreningen också räknas med.
  const filteredOrders = allOrders.filter((order) => order.note && order.note.includes(tag));

  let filteredAssociationOrders = [];
  for (let i = 0; i < allOrders.length; i++) {
    const singleOrder = allOrders[i];
    const orderNote = allOrders[i].note;
    if (orderNote) {
      const firstNote = orderNote.split("/")[0];
      if (firstNote === associationTag) {
        filteredAssociationOrders.push(singleOrder);
      }
    }
  }
  const sum = filteredOrders.reduce((acc, order) => acc + parseFloat(order.subtotalPriceSet.presentmentMoney.amount), 0);

  const allKickbacks = filteredOrders.map((order) =>
    order.lineItems.edges.map((edge, index) => {
      if (edge.node.product && edge.node.product.metafield) {
        let sum;
        const kickbackValue = JSON.parse(edge.node.product.metafield.value);
        const price = edge.node.variant?.price;
        sum = Number(price) * Number("0." + kickbackValue[0]);
        return sum;
      }
    })
  );

  let sumOfKickback = 0;

  for (let i = 0; i < allKickbacks.length; i++) {
    for (let j = 0; j < allKickbacks[i].length; j++) {
      if (allKickbacks[i][j]) {
        sumOfKickback += allKickbacks[i][j];
      }
    }
  }

  res.json({ orders: filteredOrders, tag, sum, sumOfKickback });
});

app.post(associatedTeamsURL, async (req, res) => {
  const tag = req.body.tag;

  const getCustomers = `{
    customers(first: 100, query: "tag:${tag}, state:ENABLED, tag_not:association") {
      edges {
        node {
          email
          id
          tags
          metafield(namespace: "myTeam", key: "profilePic") {
            reference {
              ... on MediaImage {
                image {
                  originalSrc
                }
              }
            }
          }
          metafields(first: 15) {
            edges {
              node {
                key
                value
                id
              }
            }
          }
        } 
      }
    }
  }`;

  const associatedTeams = await shopify.graphql(getCustomers);

  res.json({ associatedTeams });
});

app.post(allTeamsURL, async (req, res) => {
  const query = req.body.query;

  let teamObject;

  const getCustomers = `query ($first: Int, $after: String) {
    customers(first: $first, query: "state:ENABLED, tag:association", after: $after) {
      edges {
        cursor
        node {
          metafield(namespace: "myTeam", key: "profilePic") {
            reference {
              ... on MediaImage {
                image {
                  originalSrc
                }
              }
            }
          }
          metafields(first: 15) {
            edges {
              node {
                value
                key
              }
            }
          }
          email
          firstName
          lastName
          id
          tags
        }
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  }`;

  let cursor = null;
  let hasNextPage = true;
  let allTeams = [];

  while (hasNextPage) {
    const variables = { first: 100, after: cursor };
    const response = await shopify.graphql(getCustomers, variables);
    const teams = response.customers.edges.map((edge) => edge.node);
    allTeams = allTeams.concat(teams);

    hasNextPage = response.customers.pageInfo.hasNextPage;
    cursor = response.customers.pageInfo.endCursor;
  }

  if (query) {
    const matchingCustomers = allTeams.filter((team) => {
      return team.metafields.edges.some((edge) => {
        return (edge.node.key === "teamName" && edge.node.value.toLowerCase().includes(query)) || (edge.node.key === "slug" && edge.node.value.toLowerCase().includes(query));
      });
    });

    teamObject = matchingCustomers.map((team) => team);
  } else {
    teamObject = allTeams.map((team) => team);
  }

  res.json({ teamObject });
});

app.post(updateSellGoalURL, async (req, res) => {
  const token = req.headers.authorization;
  const metaOwnerId = req.body.ownerId;
  const sellGoal = req.body.sellGoal;

  const access = await confirmAccess(token);

  if (!access.access) return res.status(403).json({ access: "Access denied" });

  const updateSellGoal = `mutation metafieldsSet($metafields: [MetafieldsSetInput!]!) {
    metafieldsSet(metafields: $metafields) {
      metafields {
        key
        value
      }
      userErrors {
        field
        message
      }
    }
  }`;

  const input = {
    metafields: [
      {
        key: "sellGoal",
        ownerId: metaOwnerId,
        value: sellGoal,
        namespace: "myTeam",
        type: "number_integer",
      },
    ],
  };

  const updatedGoal = await shopify.graphql(updateSellGoal, input);

  res.json({ updatedGoal });
});

app.post(updateMetafieldURL, async (req, res) => {
  const token = req.headers.authorization;
  const metaOwnerId = req.body.ownerId;
  const metaName = req.body.name;
  const metaDesc = req.body.description;
  const metaPic = req.body.picture;
  const metaMember = req.body.member;
  const metaMemberLink = req.body.link;

  const access = await confirmAccess(token);

  if (!access.access) return res.status(403).json({ access: "Access denied" });

  const updateMetaQuery = `mutation metafieldsSet($metafields: [MetafieldsSetInput!]!) {
   metafieldsSet(metafields: $metafields) {
     metafields {
       key
       value
     }
     userErrors {
       field
       message
     }
   }
}
`;

  const adminQuery = `{
    customer(id: "${metaOwnerId}") {
       phone
       email
      metafields(first: 15) {
        edges {
          node {
            key
            value
            id
          }
        }
      }
    }
  }`;

  const adminInfo = await shopify.graphql(adminQuery);

  if (!adminInfo) return;

  let newMemberLinks;
  let newMembers;

  const metaFields = adminInfo.customer.metafields.edges.filter((curr) => curr.node.key === "memberLinks");

  const memberMetaField = adminInfo.customer.metafields.edges.filter((curr) => curr.node.key === "members");

  if (metaFields) {
    const oldMemberLinks = metaFields.length ? JSON.parse(metaFields[0].node.value) : [];

    const oldMembers = memberMetaField.length ? JSON.parse(memberMetaField[0].node.value) : [];

    newMemberLinks = [...oldMemberLinks];

    newMembers = [...oldMembers];

    newMemberLinks.push(metaMemberLink);

    newMembers.push(metaMember);
  }

  const metafieldsToUpdate = [];

  if (metaMemberLink) {
    metafieldsToUpdate.push({
      key: "memberLinks",
      ownerId: metaOwnerId,
      value: JSON.stringify(newMemberLinks),
      namespace: "myTeam",
      type: "list.single_line_text_field",
    });
  }

  if (metaMember) {
    metafieldsToUpdate.push({
      key: "members",
      ownerId: metaOwnerId,
      value: JSON.stringify(newMembers),
      namespace: "myTeam",
      type: "list.single_line_text_field",
    });
  }

  if (metaName) {
    metafieldsToUpdate.push({
      key: "teamName",
      ownerId: metaOwnerId,
      value: metaName,
      namespace: "myTeam",
      type: "single_line_text_field",
    });
  }

  if (metaDesc) {
    metafieldsToUpdate.push({
      key: "description",
      ownerId: metaOwnerId,
      value: metaDesc,
      namespace: "myTeam",
      type: "multi_line_text_field",
    });
  }

  if (metaPic) {
    metafieldsToUpdate.push({
      key: "profilePic",
      ownerId: metaOwnerId,
      value: metaPic,
      namespace: "myTeam",
      type: "single_line_text_field",
    });
  }

  const input = {
    metafields: metafieldsToUpdate,
  };

  const updatedMeta = await shopify.graphql(updateMetaQuery, input);

  res.json({ updatedMeta, adminInfo });
});

app.post(updateCustomerURL, async (req, res) => {
  const token = req.headers.authorization;
  const customerId = req.body.id;
  const phoneNumber = req.body.phone;
  const email = req.body.email;

  const access = await confirmAccess(token);

  if (!access.access) return res.status(403).json({ access: "Access denied" });

  const input = {
    input: {
      id: customerId,
    },
  };

  if (phoneNumber) {
    input.input.phone = phoneNumber;
  }

  if (email) {
    input.input.email = email;
  }

  const updateCustomerQuery = `mutation customerUpdate($input: CustomerInput!) {
    customerUpdate(input: $input) {
      userErrors {
        field
        message
      }
      customer {
        id
        phone
        email
        metafields(first: 15) {
          edges {
            node {
              key
              id
              value
              namespace
            }
          }
        }
      }
    }
  }`;

  const updatedCustomer = await shopify.graphql(updateCustomerQuery, input);

  res.json({ updatedCustomer });
});

app.post(updateCustomerAdminURL, async (req, res) => {
  const customerId = req.body.id;

  const adminQuery = `{
        customer(id: "${customerId}") {
           phone
           email
           id
           tags
          metafields(first: 15) {
            edges {
              node {
                key
                value
                id
              }
            }
          }
          orders(first: 100) {
            edges {
              node {
                confirmed
              }
            }
          }
        }
      }`;

  const adminInfo = await shopify.graphql(adminQuery);

  const backgroundImgQuery = `{
         customer(id: "${customerId}") {
           metafield(namespace: "custom", key: "background_image") {
             reference {
               ... on MediaImage {
                 image {
                   originalSrc
                 }
               }
             }
           }
         }
       }`;

  const customerBgImage = await shopify.graphql(backgroundImgQuery);

  const query = `{
       customer(id: "${customerId}") {
         metafield(namespace: "myTeam", key: "profilePic") {
           reference {
             ... on MediaImage {
               image {
                 originalSrc
               }
             }
           }
         }
       }
     }`;

  const customerImage = await shopify.graphql(query);

  res.json({ adminInfo, customerImage, customerBgImage });
});

app.post(getCustomerURL, async (req, res) => {
  const tag = req.body.tag;

  let params = { limit: 100 };
  let customers = [];
  let allCustomers = [];

  do {
    customers = await shopify.customer.list(params);
    allCustomers = allCustomers.concat(customers);
    params = customers.nextPageParameters;
  } while (params !== undefined);

  let filteredCustomers = [];

  for (let i = 0; i < allCustomers.length; i++) {
    const corrCustomer = allCustomers[i];
    const tags = corrCustomer.tags;
    const splittedTags = tags.split(",");
    for (let j = 0; j < splittedTags.length; j++) {
      const singleTag = splittedTags[j].trim();
      if (singleTag === tag) {
        filteredCustomers.push(corrCustomer);
      }
    }
  }
  if (!filteredCustomers.length) {
    res.json({ message: "No customers found with the given tag." });
    return;
  }

  const customerId = filteredCustomers[0].id;

  const customerMetafields = await shopify.metafield.list({
    metafield: { owner_resource: "customer", owner_id: customerId },
  });

  const query = `{
     customer(id: "gid://shopify/Customer/${customerId}") {
       metafield(namespace: "myTeam", key: "profilePic") {
         reference {
           ... on MediaImage {
             image {
               originalSrc
             }
           }
         }
       }
     }
   }`;

  const customerImage = await shopify.graphql(query);

  const customerBgImageQuery = `{
      customer(id: "gid://shopify/Customer/${customerId}") {
        metafield(namespace: "custom", key: "background_image") {
          reference {
            ... on MediaImage {
              image {
                originalSrc
              }
            }
          }
        }
      }
    }`;

  const customerBgImage = await shopify.graphql(customerBgImageQuery);

  res.json({ filteredCustomers, customerMetafields, customerImage, customerBgImage });
});

app.post(styleSettingsURL, async (req, res) => {
  const token = req.headers.authorization;
  const style = req.body.style;
  const metaOwnerId = req.body.ownerId;

  const access = await confirmAccess(token);

  if (!access.access) return res.status(403).json({ access: "Access denied" });

  const updateMetaQuery = `mutation metafieldsSet($metafields: [MetafieldsSetInput!]!) {
      metafieldsSet(metafields: $metafields) {
        metafields {
          key
          value
        }
        userErrors {
          field
          message
        }
      }
  }
  `;

  const metafieldsToUpdate = [
    {
      key: "customer_style_settings",
      ownerId: style.ownerId,
      value: JSON.stringify(style.style),
      namespace: "custom",
      type: "json",
    },
  ];

  const input = {
    metafields: metafieldsToUpdate,
  };

  const updatedMeta = await shopify.graphql(updateMetaQuery, input);

  res.json({ response: updatedMeta });
});

const log = (input) => {
  var now = new Date(Date.now());
  let month = (now.getMonth() + 1).toString().padStart(2, "0");
  let day = now.getDate().toString().padStart(2, "0");
  var formatted = now.getFullYear() + "-" + month + "-" + day + " " + now.getHours() + ":" + now.getMinutes() + ":" + now.getSeconds();
  console.error("[" + formatted + "] " + input);
};
