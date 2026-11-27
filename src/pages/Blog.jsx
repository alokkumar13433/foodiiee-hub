import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, Calendar, ArrowRight, Search } from 'lucide-react';
import { blogPosts, getFeaturedPost } from '../data/blogs';
import '../styles/blog.css';

const BLOG_CATEGORIES = ['All', 'Technique', 'Food Science', 'Culture', 'Health', 'Desserts', 'Beverages', 'Industry', 'Lifestyle'];

function BlogCard({ post, featured = false }) {
  if (featured) {
    return (
      <Link to={`/journal/${post.slug}`} className="blog-featured-card">
        <div className="blog-featured-image">
          <img
            src={post.coverImage}
            alt={post.title}
            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=70'; }}
          />
          <div className="blog-featured-overlay" />
          <div className="blog-featured-content">
            <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
              <span className="blog-category-tag">{post.category}</span>
              <span className="blog-category-tag featured-tag">Featured</span>
            </div>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(26px, 3.5vw, 46px)', color: '#fff', fontWeight: 400, lineHeight: 1.1, marginBottom: 16 }}>
              {post.title}
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: 15, lineHeight: 1.65, maxWidth: 560, marginBottom: 24 }}>
              {post.excerpt}
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <img
                src={post.author.avatar}
                alt={post.author.name}
                style={{ width: 36, height: 36, borderRadius: '50%', border: '2px solid rgba(255,255,255,0.3)', objectFit: 'cover' }}
                onError={(e) => { e.target.style.display = 'none'; }}
              />
              <div>
                <div style={{ color: '#fff', fontWeight: 600, fontSize: 14 }}>{post.author.name}</div>
                <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12 }}>
                  <Calendar size={10} style={{ display: 'inline', marginRight: 4 }} />
                  {new Date(post.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                  <span style={{ marginLeft: 12 }}>
                    <Clock size={10} style={{ display: 'inline', marginRight: 4 }} />
                    {post.readingTime} min read
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <Link to={`/journal/${post.slug}`} className="blog-card">
        <div className="blog-card-image">
          <img
            src={post.coverImage}
            alt={post.title}
            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=70'; }}
            loading="lazy"
          />
        </div>
        <div className="blog-card-body">
          <span className="blog-category-tag" style={{ marginBottom: 10, display: 'inline-block' }}>{post.category}</span>
          <h3 className="blog-card-title">{post.title}</h3>
          <p className="blog-card-excerpt">{post.excerpt}</p>
          <div className="blog-card-meta">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              style={{ width: 28, height: 28, borderRadius: '50%', objectFit: 'cover' }}
              onError={(e) => { e.target.style.display = 'none'; }}
            />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{post.author.name}</div>
              <div style={{ display: 'flex', gap: 8, fontSize: 12, color: 'var(--text-muted)' }}>
                <span>{new Date(post.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>
                <span>·</span>
                <span>{post.readingTime} min read</span>
              </div>
            </div>
            <ArrowRight size={16} color="var(--primary)" style={{ flexShrink: 0 }} />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function Blog() {
  const [catFilter, setCatFilter] = useState('All');
  const [search, setSearch] = useState('');
  const featured = getFeaturedPost();

  const filtered = blogPosts.filter((p) => {
    const matchCat = catFilter === 'All' || p.category === catFilter;
    const matchSearch = !search.trim() || p.title.toLowerCase().includes(search.toLowerCase()) || p.excerpt.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="page-wrapper">
      <div className="container" style={{ paddingBottom: 80 }}>
        {/* Header */}
        <div style={{ marginBottom: 40 }}>
          <div className="section-eyebrow" style={{ marginBottom: 8 }}>Food Stories</div>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(32px, 4vw, 56px)', fontWeight: 400, letterSpacing: '-0.02em' }}>
            The <em style={{ fontStyle: 'italic', color: 'var(--primary)' }}>Journal</em>
          </h1>
        </div>

        {/* Featured */}
        {featured && catFilter === 'All' && !search && (
          <div style={{ marginBottom: 56 }}>
            <BlogCard post={featured} featured />
          </div>
        )}

        {/* Filter + search */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 32, flexWrap: 'wrap' }}>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 8, background: 'var(--surface)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-pill)', padding: '9px 16px', minWidth: 200 }}>
            <Search size={15} color="var(--text-muted)" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search articles…"
              style={{ flex: 1, border: 'none', outline: 'none', background: 'none', fontSize: 14 }}
            />
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {BLOG_CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setCatFilter(c)}
                style={{
                  padding: '7px 16px', borderRadius: 'var(--radius-pill)', fontSize: 13, fontWeight: 500,
                  background: catFilter === c ? 'var(--primary)' : 'var(--surface)',
                  color: catFilter === c ? '#fff' : 'var(--text-secondary)',
                  border: catFilter === c ? 'none' : '1.5px solid var(--border)',
                  transition: 'all 0.2s',
                }}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '64px 0', color: 'var(--text-muted)' }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>📰</div>
            <p>No articles found for your search.</p>
          </div>
        ) : (
          <div className="blog-grid">
            {filtered.filter((p) => !(p.featured && catFilter === 'All' && !search)).map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
