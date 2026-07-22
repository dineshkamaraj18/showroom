import './BikeCard.css'

const brandColors = {
  Honda: '#e40012',
  Yamaha: '#0033a0',
  Kawasaki: '#00a650',
  Suzuki: '#0051a5',
  Royal: '#1a1a2e',
  Bajaj: '#1e40af',
  TVS: '#dc2626',
  Hero: '#1d4ed8',
}

function getBrandColor(brand = '') {
  const key = Object.keys(brandColors).find(k => brand.toLowerCase().includes(k.toLowerCase()))
  return key ? brandColors[key] : '#ff5a1f'
}

function formatPrice(price) {
  if (price >= 100000) return `₹${(price / 100000).toFixed(1)}L`
  if (price >= 1000)   return `₹${(price / 1000).toFixed(0)}K`
  return `₹${price}`
}

export default function BikeCard({ bike }) {
  const accentColor = getBrandColor(bike.brand)
  const initials = bike.brand?.slice(0, 2).toUpperCase() || 'BK'

  return (
    <div className="bike-card">
      <div className="bike-card__header" style={{ '--brand-color': accentColor }}>
        <div className="bike-card__brand-badge">{initials}</div>
        <div className="bike-card__graphic">
          <svg width="160" height="80" viewBox="0 0 160 80" fill="none" opacity="0.18">
            <circle cx="35" cy="58" r="20" stroke="white" strokeWidth="3"/>
            <circle cx="125" cy="58" r="20" stroke="white" strokeWidth="3"/>
            <path d="M35 58L55 20H90L125 58" stroke="white" strokeWidth="3" strokeLinejoin="round"/>
            <path d="M90 20L100 40" stroke="white" strokeWidth="3"/>
            <path d="M100 40H120" stroke="white" strokeWidth="3"/>
            <path d="M55 20L50 35" stroke="white" strokeWidth="2.5"/>
            <path d="M50 35H35" stroke="white" strokeWidth="2.5"/>
          </svg>
        </div>
        <div className="bike-card__accent-line" style={{ background: accentColor }} />
      </div>

      <div className="bike-card__body">
        <div className="bike-card__brand" style={{ color: accentColor }}>
          {bike.brand}
        </div>
        <h3 className="bike-card__name display-font">{bike.name}</h3>

        <div className="bike-card__price">{formatPrice(bike.price)}</div>

        {bike.showroomId && (
          <div className="bike-card__showroom">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
              <path d="M6 1a3.5 3.5 0 100 7A3.5 3.5 0 006 1zM0 4.5a6 6 0 1112 0c0 3.31-6 7.5-6 7.5S0 7.81 0 4.5z"/>
            </svg>
            <span>
              {bike.showroomId?.name || 'Showroom available'}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}