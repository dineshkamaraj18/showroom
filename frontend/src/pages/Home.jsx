import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getBikes, getShowrooms } from '../services/api'
import './Home.css'

export default function Home() {
  const [stats, setStats] = useState({ bikes: 0, showrooms: 0, brands: 0 })
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    Promise.all([getBikes(), getShowrooms()]).then(([bikes, showrooms]) => {
      const brands = new Set(bikes.map(b => b.brand)).size
      setStats({ bikes: bikes.length, showrooms: showrooms.length, brands })
    }).catch(() => {})
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    if (search.trim()) {
      navigate(`/results?name=${encodeURIComponent(search.trim())}`)
    } else {
      navigate('/results')
    }
  }

  return (
    <div className="home">
      {/* ——— HERO ——— */}
      <section className="hero">
        <div className="hero__bg">
          <div className="hero__grid" />
          <div className="hero__gradient" />
        </div>

        <div className="container hero__inner">
          <div className="hero__eyebrow">
            <span className="tag tag-fuel">New Arrivals Weekly</span>
          </div>
          <h1 className="hero__title display-font">
            Find Your<br />
            <span className="hero__title-accent">Perfect</span> Ride
          </h1>
          <p className="hero__subtitle">
            Search across verified showrooms. Filter by brand, price,
            and location — your next bike is one search away.
          </p>

          <form className="hero__search" onSubmit={handleSearch}>
            <div className="hero__search-input-wrap">
              <svg className="hero__search-icon" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="8" cy="8" r="5"/>
                <path d="M12 12l4 4"/>
              </svg>
              <input
                type="text"
                placeholder="Search by bike name or brand..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="hero__search-input"
              />
            </div>
            <button type="submit" className="btn-primary">Search</button>
          </form>

          <div className="hero__stats">
            <div className="hero__stat">
              <span className="hero__stat-num display-font">{stats.bikes}+</span>
              <span className="hero__stat-label">Bikes Listed</span>
            </div>
            <div className="hero__stat-divider" />
            <div className="hero__stat">
              <span className="hero__stat-num display-font">{stats.showrooms}+</span>
              <span className="hero__stat-label">Showrooms</span>
            </div>
            <div className="hero__stat-divider" />
            <div className="hero__stat">
              <span className="hero__stat-num display-font">{stats.brands}+</span>
              <span className="hero__stat-label">Brands</span>
            </div>
          </div>
        </div>

        {/* Decorative bike silhouette */}
        <div className="hero__deco">
          <svg viewBox="0 0 400 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="90" cy="140" r="55" stroke="white" strokeWidth="6" opacity="0.06"/>
            <circle cx="310" cy="140" r="55" stroke="white" strokeWidth="6" opacity="0.06"/>
            <circle cx="90" cy="140" r="30" stroke="white" strokeWidth="3" opacity="0.05"/>
            <circle cx="310" cy="140" r="30" stroke="white" strokeWidth="3" opacity="0.05"/>
            <path d="M90 140L140 50H230L310 140" stroke="white" strokeWidth="8" strokeLinejoin="round" opacity="0.07"/>
            <path d="M230 50L255 100" stroke="white" strokeWidth="6" opacity="0.07"/>
            <path d="M255 100H310" stroke="white" strokeWidth="6" opacity="0.07"/>
            <path d="M140 50L125 90H90" stroke="white" strokeWidth="5" opacity="0.06"/>
          </svg>
        </div>
      </section>

      {/* ——— HOW IT WORKS ——— */}
      <section className="how-it-works container">
        <div className="section-header">
          <h2 className="display-font section-title">How It Works</h2>
          <p className="section-sub">Three steps to your new bike</p>
        </div>
        <div className="steps">
          <div className="step">
            <div className="step__number display-font">1</div>
            <h3 className="step__title">Set Your Filters</h3>
            <p className="step__desc">Choose brand, price range, and showroom. Mix and match until the field is right.</p>
          </div>
          <div className="step__arrow">›</div>
          <div className="step">
            <div className="step__number display-font">2</div>
            <h3 className="step__title">Browse Results</h3>
            <p className="step__desc">See every matching bike with full specs and pricing, pulled live from our database.</p>
          </div>
          <div className="step__arrow">›</div>
          <div className="step">
            <div className="step__number display-font">3</div>
            <h3 className="step__title">Visit the Showroom</h3>
            <p className="step__desc">Find the showroom nearest to you and walk in knowing exactly what you want.</p>
          </div>
        </div>
      </section>

      {/* ——— CTA ——— */}
      <section className="cta-band">
        <div className="container cta-band__inner">
          <div>
            <h2 className="display-font cta-band__title">Ready to ride?</h2>
            <p className="cta-band__sub">Every bike in our database is showroom-verified.</p>
          </div>
          <a href="/results" className="btn-primary cta-band__btn">
            Browse All Bikes →
          </a>
        </div>
      </section>
    </div>
  )
}