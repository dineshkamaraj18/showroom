import './ShowroomCard.css'

export default function ShowroomCard({ showroom }) {
  return (
    <div className="showroom-card">
      <div className="showroom-card__icon">
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="2" y="10" width="24" height="16" rx="2"/>
          <path d="M6 10V7a2 2 0 012-2h12a2 2 0 012 2v3"/>
          <path d="M10 26v-6h8v6"/>
          <path d="M2 16h24"/>
        </svg>
      </div>
      <div className="showroom-card__info">
        <h3 className="showroom-card__name display-font">{showroom.name}</h3>
        {showroom.location && (
          <p className="showroom-card__location">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
              <path d="M6 1a3.5 3.5 0 100 7A3.5 3.5 0 006 1zM0 4.5a6 6 0 1112 0c0 3.31-6 7.5-6 7.5S0 7.81 0 4.5z"/>
            </svg>
            {showroom.location}
          </p>
        )}
        {showroom.phone && (
          <p className="showroom-card__phone">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
              <path d="M10.3 8.1L8.7 6.5c-.4-.4-1-.4-1.4 0l-.6.6c-.1.1-.3.1-.4 0L4.9 5.7 3.5 4.3c-.1-.1-.1-.3 0-.4l.6-.6c.4-.4.4-1 0-1.4L2.5 1.3C2.1.9 1.5.9 1.1 1.3L.5 2C-.1 2.6.1 4.2 2 6.1l3.9 3.9c1.9 1.9 3.5 2.1 4.1 1.5l.6-.6c.4-.4.4-1.1-.3-1.8z"/>
            </svg>
            {showroom.phone}
          </p>
        )}
      </div>
      {showroom.bikeCount != null && (
        <div className="showroom-card__count">
          <span className="showroom-card__count-num">{showroom.bikeCount}</span>
          <span className="showroom-card__count-label">bikes</span>
        </div>
      )}
    </div>
  )
}