import avatar1 from '../img/avatar-1.svg'
import avatar2 from '../img/avatar-2.svg'
import frame from '../img/test-frame.svg'
import cardSwipe from '../img/card-swipe.svg'
import leaf from '../img/leaf.svg'
import flag from '../img/swe-flag.svg'
import truck from '../img/truck.svg'

export const weAre = [
  { 
    id: 1,
    title: '2023',
    info: 'Startades företaget'
  },
  { 
    id: 2,
    title: '100-tals',
    info: 'Klubbar registrerade'
  },
  { 
    id: 3,
    title: '10',
    info: 'Miljoner i förtjänst till barns & ungdomars föreningsliv'
  },
  { 
    id: 4,
    title: '10k',
    info: 'Produkter sålda'
  },
]

export const dummyData = [
  { 
    id: 1,
    title: 'Underrubrik',
    info: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.'
  },
  { 
    id: 2,
    title: 'Underrubrik',
    info: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.'
  },
]

export const reviews = [
  { 
    id: 1,
    rating: 3,
    description: '"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat."',
    avatar: avatar1,
    customer: 'Haj Hajsson'
  },
  {
    id: 2,
    rating: 5,
    description: '"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat."',
    avatar: avatar2,
    customer: 'Kalle Kallesson'
  }
]

export const procedureData = [
  { 
    id: 1,
    title: 'Anmäl ditt intresse',
    info: 'Strax efter det att ni anmält ert intresse, kommer ni får ett mail ifrån oss med all information ni behöver.'
  },
  { 
    id: 2,
    title: 'Välj modell och sätt upp mål',
    info: 'Vad passar bäst för just din förening/ditt lag? Sätt upp säljmål- och leveransmodell som passar din förening och era medlemmar bäst.'
  },
  { 
    id: 3,
    title: 'Börja sälja',
    info: 'När ni är registrerade är det bara att komma igång med sin försäljning. TIPS! Sprid era säljlänkar via sms, mail och sociala medier.'
  },
  { 
    id: 4,
    title: 'Håll koll på försäljningen',
    info: 'Varje lag kan följa sin försäljning på sin lagsida.'
  }
]

export const checkoutData = [
  {
    id: 1,
    question: 'Produktbeskrivning',
    answer: 'Eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.'
  },
  {
    id: 2,
    question: 'Leveransinformation',
    answer: 'Eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.'
  }
]

export const faqData = [
  {
    id: 1,
    question: 'Hur lång är min fråga?',
    answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.',
  },
  {
    id: 2,
    question: 'Denna frågan är lite längre va?',
    answer: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio repudiandae necessitatibus sed exercitationem accusamus doloribus dignissimos ea architecto porro sint, natus quas soluta, magnam et veritatis dicta aut consequuntur quidem.',
  },
  {
    id: 3,
    question: 'Kort fråga?',
    answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.',
  },
  {
    id: 4,
    question: 'En ny fråga kommer här?',
    answer: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio repudiandae necessitatibus sed exercitationem accusamus doloribus dignissimos ea architecto porro sint, natus quas soluta, magnam et veritatis dicta aut consequuntur quidem.',
  },
  {
    id: 5,
    question: 'Sista frågan blir denna då?',
    answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.',
  }
]

export const frames = [
  {
    name: 'Ekram',
    img: frame
  },
  {
    name: 'Svart träram',
    img: frame
  },
  {
    name: 'Vit ram',
    img: frame
  },
  {
    name: 'Haj ram',
    img: frame
  },
  {
    name: 'Lila ram',
    img: frame
  },
  {
    name: 'Guld ram',
    img: frame
  },
  {
    name: 'Silver ram',
    img: frame
  },
]

export const singleProdItems = [
  {
    title: 'MILJÖVÄNLIGA TRYCKPROCESSER',
    img: leaf
  },
  {
    title: 'SNABBA LEVERANSER',
    img: truck
  },
  {
    title: 'SÄKRA BETALNINGAR',
    img: cardSwipe
  },
  {
    title: 'TILLVERKAS I SVERIGE',
    img: flag
  },
]

export const sortingData = [
  'PRIS: LÄGST FÖRST',
  'PRIS: HÖGST FÖRST',
  'A-Ö',
  'Ö-A'
]

export const filterData = [
  {
    name: 'Poster',
    value: 'poster'
  },
  {
    name: 'Canvas',
    value: 'canvas'
  },
  {
    name: 'Ramar',
    value: 'frame'
  },
]

export const colors = {
  dark_green: '#274F3E',
  light_green: '#00B266',
  military_green: '#60766D',
  white: '#FFFFFF',
  yellow: '#EBFF04',
  orange: '#FF6108'
}