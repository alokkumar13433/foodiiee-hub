import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { menuItems, categories } from '../data/menu';
import { restaurants } from '../data/restaurants';
import FoodCard from '../components/FoodCard';
import '../styles/restaurants.css';

const SORT_OPTIONS = [
  { id: 'popular', label: 'Most Popular' },
  { id: 'rating', label: 'Highest Rated' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
];

const PAGE_SIZE = 8;

export default function Restaurants() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [selectedRestaurant, setSelectedRestaurant] = useState(searchParams.get('restaurant') || 'all');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [vegFilter, setVegFilter] = useState(null); // null | 'veg' | 'nonveg'
  const [maxPrice, setMaxPrice] = useState(600);
  const [sort, setSort] = useState('popular');
  const [page, setPage] = useState(1);
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    setSearch(searchParams.get('search') || '');
    if (searchParams.get('restaurant')) setSelectedRestaurant(searchParams.get('restaurant'));
    if (searchParams.get('category')) setSelectedCategory(searchParams.get('category'));
  }, [searchParams]);

  const filtered = useMemo(() => {
    let items = [...menuItems];

    if (search.trim()) {
      const q = search.toLowerCase();
      items = items.filter((i) =>
        i.name.toLowerCase().includes(q) ||
        i.description.toLowerCase().includes(q) ||
        i.category.toLowerCase().includes(q)
      );
    }

    if (selectedRestaurant !== 'all') {
      items = items.filter((i) => i.restaurantId === selectedRestaurant);
    }

    if (selectedCategory !== 'all') {
      const catLabel = categories.find((c) => c.id === selectedCategory)?.label || selectedCategory;
      items = items.filter((i) => i.category.toLowerCase() === catLabel.toLowerCase() || i.category.toLowerCase().replace(/\s+/g, '-') === selectedCategory);
    }

    if (vegFilter === 'veg') items = items.filter((i) => i.isVeg);
    if (vegFilter === 'nonveg') items = items.filter((i) => !i.isVeg);

    items = items.filter((i) => i.price <= maxPrice);

    switch (sort) {
      case 'rating': items.sort((a, b) => b.rating - a.rating); break;
      case 'price-asc': items.sort((a, b) => a.price - b.price); break;
      case 'price-desc': items.sort((a, b) => b.price - a.price); break;
      default: items.sort((a, b) => (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0)); break;
    }

    return items;
  }, [search, selectedRestaurant, selectedCategory, vegFilter, maxPrice, sort]);

  const paged = filtered.slice(0, page * PAGE_SIZE);
  const hasMore = paged.length < filtered.length;

  const activeFilters = [
    selectedRestaurant !== 'all' && { key: 'restaurant', label: restaurants.find((r) => r.id === selectedRestaurant)?.name },
    selectedCategory !== 'all' && { key: 'category', label: categories.find((c) => c.id === selectedCategory)?.label || selectedCategory },
    vegFilter && { key: 'veg', label: vegFilter === 'veg' ? 'Vegetarian' : 'Non-Vegetarian' },
    maxPrice < 600 && { key: 'price', label: `Max ₹${maxPrice}` },
  ].filter(Boolean);

  function clearFilter(key) {
    if (key === 'restaurant') setSelectedRestaurant('all');
    if (key === 'category') setSelectedCategory('all');
    if (key === 'veg') setVegFilter(null);
    if (key === 'price') setMaxPrice(600);
    setPage(1);
  }

  function clearAll() {
    setSearch('');
    setSelectedRestaurant('all');
    setSelectedCategory('all');
    setVegFilter(null);
    setMaxPrice(600);
    setPage(1);
  }

  const FilterPanel = (
    <div className="filter-panel">
      <div style={{ fontFamily: 'var(--font-serif)', fontSize: 18, marginBottom: 20 }}>Filters</div>

      {/* Restaurant */}
      <div className="filter-group">
        <div className="filter-label">Restaurant</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {[{ id: 'all', name: 'All Restaurants' }, ...restaurants].map((r) => (
            <label key={r.id} className="filter-radio">
              <input
                type="radio"
                name="restaurant"
                checked={selectedRestaurant === r.id}
                onChange={() => { setSelectedRestaurant(r.id); setPage(1); }}
              />
              <span>{r.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Category */}
      <div className="filter-group">
        <div className="filter-label">Category</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          <button
            className={`filter-chip ${selectedCategory === 'all' ? 'active' : ''}`}
            onClick={() => { setSelectedCategory('all'); setPage(1); }}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              className={`filter-chip ${selectedCategory === c.id ? 'active' : ''}`}
              onClick={() => { setSelectedCategory(c.id); setPage(1); }}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Veg filter */}
      <div className="filter-group">
        <div className="filter-label">Dietary</div>
        <div style={{ display: 'flex', gap: 8 }}>
          {[
            { id: null, label: 'All' },
            { id: 'veg', label: '🟢 Veg Only' },
            { id: 'nonveg', label: '🔴 Non-Veg' },
          ].map(({ id, label }) => (
            <button
              key={String(id)}
              className={`filter-chip ${vegFilter === id ? 'active' : ''}`}
              onClick={() => { setVegFilter(id); setPage(1); }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Price */}
      <div className="filter-group">
        <div className="filter-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Max Price</span>
          <span style={{ color: 'var(--primary)', fontWeight: 600 }}>₹{maxPrice}</span>
        </div>
        <input
          type="range"
          min={100}
          max={600}
          step={50}
          value={maxPrice}
          onChange={(e) => { setMaxPrice(Number(e.target.value)); setPage(1); }}
          className="price-slider"
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
          <span>₹100</span><span>₹600</span>
        </div>
      </div>

      {activeFilters.length > 0 && (
        <button className="btn btn-ghost btn-sm" style={{ width: '100%' }} onClick={clearAll}>
          Clear all filters
        </button>
      )}
    </div>
  );

  return (
    <div className="page-wrapper">
      <div className="container">
        <div style={{ paddingBottom: 48 }}>
          {/* Header */}
          <div style={{ marginBottom: 32 }}>
            <div className="section-eyebrow" style={{ marginBottom: 8 }}>Explore</div>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(32px, 4vw, 52px)', fontWeight: 400, letterSpacing: '-0.02em', marginBottom: 8 }}>
              The Full Menu
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: 15 }}>
              {filtered.length} items across {restaurants.length} restaurants
            </p>
          </div>

          {/* Search + Sort bar */}
          <div className="menu-controls">
            <div className="menu-search-wrap">
              <Search size={16} color="var(--text-muted)" />
              <input
                type="text"
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                placeholder="Search menu items…"
                className="menu-search"
              />
              {search && (
                <button onClick={() => { setSearch(''); setPage(1); }}>
                  <X size={15} color="var(--text-muted)" />
                </button>
              )}
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <div className="sort-select-wrap">
                <select
                  value={sort}
                  onChange={(e) => { setSort(e.target.value); setPage(1); }}
                  className="sort-select"
                >
                  {SORT_OPTIONS.map((o) => (
                    <option key={o.id} value={o.id}>{o.label}</option>
                  ))}
                </select>
                <ChevronDown size={14} className="sort-select-icon" />
              </div>
              <button
                className="btn btn-ghost btn-sm mobile-filter-btn"
                onClick={() => setFiltersOpen(true)}
              >
                <SlidersHorizontal size={15} /> Filters
                {activeFilters.length > 0 && (
                  <span style={{ background: 'var(--primary)', color: '#fff', borderRadius: '50%', width: 18, height: 18, fontSize: 11, fontWeight: 700, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                    {activeFilters.length}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Active filter chips */}
          {activeFilters.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
              {activeFilters.map((f) => (
                <div key={f.key} style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'var(--primary-light)', color: 'var(--primary)', borderRadius: 'var(--radius-pill)', padding: '4px 12px', fontSize: 13, fontWeight: 500 }}>
                  {f.label}
                  <button onClick={() => clearFilter(f.key)}>
                    <X size={12} />
                  </button>
                </div>
              ))}
              <button onClick={clearAll} style={{ fontSize: 13, color: 'var(--text-muted)', padding: '4px 8px' }}>
                Clear all
              </button>
            </div>
          )}

          <div className="menu-layout">
            {/* Filter panel — desktop */}
            <div className="filter-panel-desktop">
              {FilterPanel}
            </div>

            {/* Grid */}
            <div>
              {filtered.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{ textAlign: 'center', padding: '80px 0' }}
                >
                  <div style={{ fontSize: 48, marginBottom: 16 }}>🍽️</div>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 24, marginBottom: 8 }}>No items found</h3>
                  <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>Try adjusting your filters or search.</p>
                  <button className="btn btn-primary" onClick={clearAll}>Clear Filters</button>
                </motion.div>
              ) : (
                <>
                  <div className="menu-grid">
                    <AnimatePresence>
                      {paged.map((item) => (
                        <FoodCard key={item.id} item={item} />
                      ))}
                    </AnimatePresence>
                  </div>
                  {hasMore && (
                    <div style={{ textAlign: 'center', marginTop: 40 }}>
                      <button
                        className="btn btn-secondary"
                        onClick={() => setPage((p) => p + 1)}
                      >
                        Load more ({filtered.length - paged.length} remaining)
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {filtersOpen && (
          <>
            <motion.div
              className="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setFiltersOpen(false)}
            />
            <motion.div
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: 'spring', damping: 26, stiffness: 300 }}
              style={{
                position: 'fixed', top: 0, left: 0, bottom: 0, width: 300,
                background: 'var(--surface)', zIndex: 1200, overflowY: 'auto',
                padding: 24, boxShadow: 'var(--shadow-xl)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 20 }}>Filters</div>
                <button onClick={() => setFiltersOpen(false)}>
                  <X size={20} color="var(--text-secondary)" />
                </button>
              </div>
              {FilterPanel}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
