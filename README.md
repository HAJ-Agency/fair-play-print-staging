# Fair Play Print Dokumentation

## Developing ching
/app -> pnpm run dev
/ -> pnpm run dev

## DOING RIGHT NOW
getTeams
vite_ constants that are wonky.
ChooseClub.jsxnp

## Testa Order
1. Starta server lokalt
   1.1. I /app kör pnpm run app <- nej INTE DENNA
   
   NEIN! 
      1.2. Kör pnpm run dev (på annan port)
      Default port är 3030 (från .env)
      netstat -ano | findstr :3030
      @see https://stackoverflow.com/a/45130296

2. Logga in Ngrok med kim@hajagency.coms google konto. 
   2.1. Skapa en ny endpoint eller använd en som finns
   2.2. Starta ngrok på samma server som 1.2.
3. Gå in och ändra i anteckningar på ordrar som behöver skickas igen.
4. Done.
C:\Users\kim\Projects\fair-play-print

## Skicka order manuellt
!! Inlogg till Ngrok
1. ngrok http http://localhost:3000
2. Kolla så att webhook i Shopify pekar mot rätt ngrok url
3. Uppdatera en order genom att ändra i anteckningar på den

### Nodemon
https://www.npmjs.com/package/nodemon
npx nodemon -h
ps aux | grep nodemon

### PM2
https://www.npmjs.com/package/pm2
npx pm2 list
npx pm2 stop [id]
npx pm2 restart [id]
npx pm2 delete [id]
npx pm2 describe [id]
npx pm2 monit

### Localhost
Ngrok - How to use. 
- Shopify - Webhook för test av orders


### LIVE
Appen snurrar på fairplay.hajagency.com


### !TODO 
Open shopping basket -> errors in console -> error in graphql query
basket:25 - 27



### Server
/app
pnpm run dev (?)

### Frontend
/
pnpm run dev

To see all ports that are being used
netstat -a
netstats -a 

## Shopify

Produkter måste ha rätt taggar utifrån när XML filen skapas.
TODO: Ge exempel!!!


## Extra
Node app snurrar på shishi.oderland.com mao vårat hajagency.com konto.

## Webhook flow
Order Created:
   Format: JSON
   URL: https://fairplay.hajagency.com/webhook_order_CFZYSpxenc3jdKgeP
   API-Version: 2025-10
   Signature: 64d29b250f318793ba54054ff2665d9ad811bf04e6a1a258d1196f485cc74e70

   Sends order as json to 

## Innehåll

1. [Installation](#installation)
2. [Arkitektur](#arkitektur)
3. [Filstruktur](#filstruktur)
4. [Deployment](#deployment)

## Installation

1. Klona repot: `git clone git@github.com:HAJ-Agency/fairplayprint.git`
2. Kör `npm i` och `cd app && npm i`.
3. För utveckling av klientsidan: kör `npm run dev` i roten och gå till `localhost:5173`.
4. För utveckling av serversidan: kör `cd app && npm run dev` och servern kör på `localhost:3000`.

## Arkitektur

Projektet är uppdelat i klientdel och serverdel.

### Klientsidan

React & Sass

1. Reactkomponenter: `src/components`.
2. Reactpages: `src/pages`.
3. Sass för Reactkomponenter: `src/sass/components`.
4. Sass för Reactpages: `src/sass/pages`.
5. GraphQL queries: `src/helpers/queries.jsx`.
6. Konstanter: `src/helpers/constants.jsx`.
7. Återanvändbara funktioner: `src/helpers/functions.jsx`.
8. Hooks: `src/hooks`.
9. Bilder/ikoner: `src/img`.

Produktdata hämtas i `src/App.jsx` och drillas ner i sidor och komponenter där dom används.

### Serversidan

Node.js

1. REST API i `app/app.js`.
2. Hemligheter förvaras med fördel i `.env`.

## Filstruktur

### Reactkomponenter/pages

Skriv i denna ordningen:

1. Imports
2. useStates
3. Hooks
4. Funktioner
5. useEffects
6. JSX

### Sass

1. En fil per Reactkomponent/Page. Registreras i `src/sass/app.scss`
2. Färgvariabler etc förvaras i: `src/sass/_variables.scss`.
3. Global CSS förvaras i: `src/sass/_globals.scss`.

## Deployment

### Klientsidan

kör `npm run deploy`

### Serversidan

1. Ladda upp `app/app.js` på servern. Starta om appen.
2. OM nya dependencies har installerats så ladda även upp `app/package.json`. Kör `npm i` på servern. Starta om appen och kör scriptet: `app` för produktion.
