import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { PulseLoader } from 'react-spinners'

import StatsModal from './StatsModal.jsx'
import Button from './Button.jsx'
import Cookies from 'js-cookie'
import ActionModal from './ActionModal.jsx'
import trashcan from '../img/green-trashcan.svg'
import arrow from '../img/arrow-team-name.svg'
import email from '../img/email-green.svg'
import copy from '../img/green-copy.svg'
import statsticIcon from '../img/statistik-ikon.png'

export default function TeamTable({ title, description, data, heads, setIsActionOpen, members, id, isActionOpen, setMemberLinks, setMembers, isPublic, associationSlug, isAssociation }) {
 const [orders, setOrders] = useState([])
 const [total, setTotal] = useState(null)
 const [copied, setCopied] = useState(null)
 const [memberOrders, setMemberOrders] = useState([])
 const [index, setIndex] = useState(null)
 const [statsIndex, setStatsIndex] = useState(null)
 const [isStatsModalOpen, setIsStatsModalOpen] = useState(false)
 const [associationOrderSum, setAssociationOrderSum] = useState(null)

 const url = import.meta.env.VITE_GOALS_URL
 const associationUrl = 'get-association-orders'
 const deleteUrl = import.meta.env.VITE_DELETE_MEMBER
 const siteUrl = import.meta.env.VITE_SITE_URL
 const token = Cookies.get('_access_token')

 const openStatsModal = (key) => {
  setStatsIndex(key)
  setIsStatsModalOpen(true)
 }
const getAssociationOrders = async () => {
    await fetch(`${siteUrl}/${associationUrl}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token
      },
      body: JSON.stringify({ token: token, associationTag: associationSlug })
    })
    .then(response => {
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json()
    })
    .then(data => {
      if(!data) return
      setAssociationOrderSum(data.sum)

      if (members) {
        setMemberOrders(prevOrders => {
          const filteredOrders = prevOrders.filter(order => order.tag !== data.tag)
          return [...filteredOrders, data]
        })
      }
      setOrders(prevOrders => {
        const filteredOrders = prevOrders.filter(order => order.tag !== data.tag);
        return [...filteredOrders, data]
      });
    })
    .catch(error => {
      console.error(error)
    })
 }

 useEffect(() => {
  if(!associationSlug) return
  getAssociationOrders() 
 }, [associationSlug])

 const getOrders = async (slug) => {
    if (!slug) return;
    await fetch(`${siteUrl}/${url}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token
      },
      body: JSON.stringify({ tag: slug, token: token, associationTag: associationSlug })
    })
    .then(response => {
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json()
    })
    .then(data => {
      if (members) {
        setMemberOrders(prevOrders => {
          const filteredOrders = prevOrders.filter(order => order.tag !== data.tag)
          return [...filteredOrders, data]
        })
      }
      setOrders(prevOrders => {
        const filteredOrders = prevOrders.filter(order => order.tag !== data.tag);
        return [...filteredOrders, data]
      });
    })
    .catch(error => {
      console.error(error)
    })
 }

 const deleteMember = async () => {
  await fetch(`${siteUrl}/${deleteUrl}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': token
    },
    body: JSON.stringify({ index: index, ownerId: id })
  })
  .then(response => {
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    return response.json();
  })
  .then(data => {
    const tempMembers = data.updatedMeta.metafieldsSet.metafields[1].value
    const parsedMembers = JSON.parse(tempMembers)
    const tempMemberLinks = data.updatedMeta.metafieldsSet.metafields[0].value
    const parsedMemberLinks = JSON.parse(tempMemberLinks)
    setMembers(parsedMembers)
    setMemberLinks(parsedMemberLinks)
  })
  .catch(error => {
    console.error(error);
  });
 }

 useEffect(() => {
  const initialValue = 0
  let totalSum
  let teamOrders = orders.reduce((acc, curr) => acc + curr.sum, initialValue)
    if(isAssociation) {
      totalSum = associationOrderSum
    } else {
      totalSum = teamOrders + associationOrderSum
    }

  setTotal(totalSum)
 }, [orders, associationOrderSum])

 useEffect(() => {
  if (data?.associatedTeams?.customers.edges) {
    data.associatedTeams.customers.edges.forEach(edge => {
      const slug = edge.node.metafields.edges.find((curr) => curr.node.key === 'slug')?.node.value;
      if (slug) {
        getOrders(slug);
      }
    });
  }
 }, [data, associationSlug]);

const getMemberRelatedOrders = async () => {
    if(!members) return
    for(const member of members) {
      const url =  member.link
      const parts = url.split('/');

      const result = parts.slice(4).join('/');
    
     await getOrders(result);
  }
}

 useEffect(() => {
  getMemberRelatedOrders()
 }, [members])

 const copyToClip = (slug, key) => {
  navigator.clipboard.writeText(slug);
  setCopied(key)
  setTimeout(() => {
    setCopied(null)
  }, 1000);
}

const triggerDeletion = (key) => {
  setIsActionOpen(true)
  setIndex(key)
}

 return (
    <div className="table-wrapper">
      <div className="title-wrapper">
        <h3 className="clash-font">{title}</h3>
        <p>{description}</p>
      </div>
      <div className='responsive-wrapper'>
        <table>
          <tr className="table-heads">
            {heads?.map((head, key) => (
              <th key={key}>{head}</th>
            ))}
          </tr>
          {!members && data?.associatedTeams?.customers.edges?.map((edge, key) => {

            const slug = edge.node.metafields.edges.find((curr) => curr.node.key === 'slug')?.node.value
            const matchingOrders = orders.filter(order => order.tag === slug)

            const sum = matchingOrders.reduce((acc, order) => acc + order.sum, 0)

            return (
              <tr className="table-data" key={key}>
                <td>
                  {data ?
                  <Link className='team-name-link' to={`/team/${slug}`}>
                  {edge.node.metafields.edges.find((curr) => curr.node.key === 'teamName')?.node.value}
                  <img src={arrow} alt="Arrow" />
                  </Link>
                  :
                  <PulseLoader color='#274F3E' size={8} />
                  }
                </td>
                <td>
                  {data ? sum : <PulseLoader color='#274F3E' size={8} />}
                </td>
                <td>
                  <button onClick={() => openStatsModal(key)} className='statistic-button'>
                    <img src={statsticIcon} alt="Statistik ikon" />
                  </button>
                    {(isStatsModalOpen && statsIndex === key) && 
                      <div className='stats-modal-relative'>
                        <StatsModal setIsStatsModalOpen={setIsStatsModalOpen} orders={matchingOrders[0].orders}/>
                      </div>
                    }
                </td>
                <td className='delete-button'>
                  <Button 
                    name={'Radera'}
                    color={'#274F3E'}
                    icon={trashcan}
                    action={() => setIsActionOpen(true)}
                  />
                </td>
              </tr>
            );
          })}
          {members &&
            members.map((member, key) => {

              const url = member.link

              const parts = url.split('/')

              const result = parts.slice(4).join('/')

              const orderAmount = memberOrders?.filter((order) => order.tag === result)

              return (
                <tr className="table-data" key={key}>
                <td>
                  <p className='team-name-text'> 
                    {member.name ? member.name : 'Inget namn angivet'}
                  </p>
                </td>
                {!isPublic &&
                  <td>
                    <p className='team-name-text'> 
                      {orderAmount[0]?.sum !== null ? orderAmount[0]?.sum : 'Ingen försäljningsdata tillgänglig'}
                    </p>
                  </td>
                }
                <td>
                  {member.link ?
                  <button onClick={() => copyToClip(member.link, key)} className='link-wrapper'>
                    <img src={copy} alt="Copy" />
                    <p className='team-name-text'> 
                      {copied === key ? 'Länken är kopierad' : member.link}
                    </p>
                  </button>
                  : 
                  'Ingen länk tillgänglig'
                  }
                </td>
                <td>
                <a className='mail-link-button has-border' href={`mailto:?subject=Stöd ${member.name ? member.name : 'ditt lag'} när du handlar!&body=Här är länken till våra produkter på Fair Play Print: ${member.link}`}>
                  <img src={email} alt="Email" />
                  MAILA LÄNK
                </a>
                </td>
                {!isPublic && 
                  <td className='delete-button'>
                  <Button 
                    name={'Radera'}
                    color={'#274F3E'}
                    icon={trashcan}
                    action={() => triggerDeletion(key)}
                  />
                </td>
                }
              </tr>
              )
            })
          }
          {!members &&  
            <tr>
              <th></th>
              <th className='total-sales'>
                {total ?
                  <p>
                    TOTAL FÖRSÄLJNING FÖRENING
                  </p>
                  :
                  ''
                }
                <h3>
                  {total
                  ?
                  `${total} kr`
                  :
                  <PulseLoader color='#274F3E' size={10} />
                  ?
                  (!total && !members)
                  :
                  ''
                  }
                </h3>
              </th>
              {total ?
              <th className='statistic-association'>
                <p>STATISTIK FÖRENING</p>
                <button onClick={() => openStatsModal('association')} className='statistic-button'>
                    <img src={statsticIcon} alt="Statistik ikon" />
                  </button>
                    {(isStatsModalOpen && statsIndex === 'association') && 
                      <div className='stats-modal-relative'>
                        <StatsModal setIsStatsModalOpen={setIsStatsModalOpen} orders={[]} associationOrders={orders}/>
                      </div>
                    }
              </th>
              :
              <th></th>
              }
            </tr>
          }
        </table>
      </div>
      {isActionOpen &&
      <ActionModal 
        title={'Är du säker på att du vill radera denna lagmedlemmen?'}
        actionButtonTitle={'Ja, ta bort.'}
        setIsActionOpen={setIsActionOpen}
        actionMessage={'Medlemmen är nu borttagen'}
        action={() => deleteMember(index)}
      />
    }
    </div>
 );
}
