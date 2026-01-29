
export default function AdminSwitcher({ page, setPage, isAssociation }) {

  const switchPage = (page) => {
    switch (page) {
      case "home":
          setPage(page)
        break;
      case "sellers":
        setPage(page)
        break;
      case "statistics":
          setPage(page)
          break;
      case "settings":
          setPage(page)
        break;
      default:
        break;
    }
  }

  return (
    <div className="admin-switcher-wrapper">
      <div className="admin-switcher"> 
        <button className={page === 'home' && 'active'} onClick={() => switchPage('home')}>
          <p>
            HEM
          </p>
        </button>
          <button className={page === 'sellers' ? 'sellers active' : 'sellers'} onClick={() => switchPage('sellers')}>
            <p>
              SÄLJARE
            </p>
          </button>
        {!isAssociation &&
          <button className={page === 'statistics' && 'active'} onClick={() => switchPage('statistics')}>
            <p>
              STATISTIK
            </p>
          </button>
        }
        <button className={page === 'settings' && 'active'} onClick={() => switchPage('settings')}>
          <p>
            INSTÄLLNINGAR
          </p>
        </button>
      </div>
    </div>
  )
}
