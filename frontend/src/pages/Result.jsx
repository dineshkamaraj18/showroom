import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import FilterForm from '../components/FilterForm'
import BikeCard from '../components/BikeCard'
import ShowroomCard from '../components/ShowroomCard'
import { searchBikes, getShowrooms } from '../services/api'
import './Result.css'

export default function Result() {
  const [searchParams] = useSearchParams()
  const [bikes, setBikes] = useState([])
  const [showrooms, setShowrooms] = useState([])
  const [loading, setLoading] = useState(false)
  const [tab, setTab] = useState('bikes')
  const [searched, setSearched] = useState(false)

  const initialFilters = {
    name: searchParams.get('name') || '',
    brand: searchParams.get('brand') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    showroomId: searchParams.get('showroomId') || '',
  }

  useEffect(() => {
    // Load all on mount
    handleSearch(initialFilters)
    getShowrooms().then(setShowrooms).catch(() => {})
  }, [])

  const handleSearch = async (filters) => {
    setLoading(true)
    setSearched(true)
    try {
      const results = await searchBikes(filters)
      setBikes(results)
    } catch (err) {
      console.error(err)
      setBikes([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="result-page">
      <div className="result-page__hero">
        <div className="container">
          <h1 className="display-font result-page__title">
            Find <span style={{ color: 'var(--fuel)' }}>Your Bike</span>
          </h1>
          <p className="result-page__sub">Filter by brand, price, or showroom</p>
        </div>
      </div>

      <div className="container result-page__body">
        <aside className="result-page__sidebar">
          <FilterForm onSearch={handleSearch} loading={loading} />
        </aside>

        <main className="result-page__main">
          {/* Tabs */}
          <div className="result-tabs">
            <button
              className={`result-tab ${tab === 'bikes' ? 'result-tab--active' : ''}`}
              onClick={() => setTab('bikes')}
            >
              Bikes
              <span className="result-tab__count">{bikes.length}</span>
            </button>
            <button
              className={`result-tab ${tab === 'showrooms' ? 'result-tab--active' : ''}`}
              onClick={() => setTab('showrooms')}
            >
              Showrooms
              <span className="result-tab__count">{showrooms.length}</span>
            </button>
          </div>

          {/* Bikes Tab */}
          {tab === 'bikes' && (
            <>
              {loading && (
                <div className="loader">
                  <div className="spinner" />
                  Searching bikes...
                </div>
              )}

              {!loading && bikes.length === 0 && searched && (
                <div className="empty-state">
                  <svg width="60" height="40" viewBox="0 0 60 40" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="14" cy="30" r="8"/>
                    <circle cx="46" cy="30" r="8"/>
                    <path d="M14 30L22 8H38L46 30"/>
                    <path d="M38 8L43 18"/>
                    <path d="M43 18H52"/>
                    <line x1="25" y1="18" x2="35" y2="18" strokeDasharray="2 2"/>
                  </svg>
                  <h3>No bikes found</h3>
                  <p>Try removing some filters or searching with a different brand name.</p>
                </div>
              )}

              {!loading && bikes.length > 0 && (
                <>
                  <p className="result-count">
                    <span>{bikes.length}</span> bike{bikes.length !== 1 ? 's' : ''} found
                  </p>
                  <div className="bikes-grid">
                    {bikes.map(bike => (
                      <BikeCard key={bike._id} bike={bike} />
                    ))}
                  </div>
                </>
              )}
            </>
          )}

          {/* Showrooms Tab */}
          {tab === 'showrooms' && (
            <>
              {showrooms.length === 0 && (
                <div className="empty-state">
                  <h3>No showrooms found</h3>
                  <p>Add showrooms via the backend to see them here.</p>
                </div>
              )}
              <div className="showrooms-list">
                {showrooms.map(s => (
                  <ShowroomCard key={s._id} showroom={s} />
                ))}
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  )
}