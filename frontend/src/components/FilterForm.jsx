import { useState, useEffect } from 'react'
import { getShowrooms } from '../services/api'
import './FilterForm.css'

const DEFAULT_FILTERS = {
  name: '',
  brand: '',
  minPrice: '',
  maxPrice: '',
  showroomId: '',
}

const BRANDS = ['Honda', 'Yamaha', 'Kawasaki', 'Suzuki', 'Royal Enfield', 'Bajaj', 'TVS', 'Hero']

export default function FilterForm({ onSearch, loading }) {
  const [filters, setFilters] = useState(DEFAULT_FILTERS)
  const [showrooms, setShowrooms] = useState([])

  useEffect(() => {
    getShowrooms().then(setShowrooms).catch(() => {})
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFilters(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSearch(filters)
  }

  const handleReset = () => {
    setFilters(DEFAULT_FILTERS)
    onSearch(DEFAULT_FILTERS)
  }

  return (
    <form className="filter-form" onSubmit={handleSubmit}>
      <div className="filter-form__grid">
        <div className="filter-group">
          <label className="filter-label">Bike Name</label>
          <input
            type="text"
            name="name"
            className="filter-input"
            placeholder="e.g. CB Shine, R15..."
            value={filters.name}
            onChange={handleChange}
          />
        </div>

        <div className="filter-group">
          <label className="filter-label">Brand</label>
          <select
            name="brand"
            className="filter-input filter-select"
            value={filters.brand}
            onChange={handleChange}
          >
            <option value="">All Brands</option>
            {BRANDS.map(b => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label className="filter-label">Min Price (₹)</label>
          <input
            type="number"
            name="minPrice"
            className="filter-input"
            placeholder="0"
            min="0"
            value={filters.minPrice}
            onChange={handleChange}
          />
        </div>

        <div className="filter-group">
          <label className="filter-label">Max Price (₹)</label>
          <input
            type="number"
            name="maxPrice"
            className="filter-input"
            placeholder="Any"
            min="0"
            value={filters.maxPrice}
            onChange={handleChange}
          />
        </div>

        {showrooms.length > 0 && (
          <div className="filter-group filter-group--wide">
            <label className="filter-label">Showroom</label>
            <select
              name="showroomId"
              className="filter-input filter-select"
              value={filters.showroomId}
              onChange={handleChange}
            >
              <option value="">All Showrooms</option>
              {showrooms.map(s => (
                <option key={s._id} value={s._id}>{s.name}</option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div className="filter-form__actions">
        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? (
            <>
              <span className="spinner" style={{ width: 14, height: 14, borderWidth: 2 }} />
              Searching...
            </>
          ) : (
            <>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="6" cy="6" r="4"/>
                <path d="M9 9l3 3"/>
              </svg>
              Search Bikes
            </>
          )}
        </button>
        <button type="button" className="btn-ghost" onClick={handleReset}>
          Clear
        </button>
      </div>
    </form>
  )
}