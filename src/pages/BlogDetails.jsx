import { Link, useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Calendar, ChevronRight } from 'lucide-react';
import { getPostBySlug, getRelatedPosts } from '../data/blogs';
import '../styles/blog.css';

export default function BlogDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const post = getPostBySlug(slug);

  if (!post) {
    return (
      <div className="page-wrapper" style={{ textAlign: 'center', padding: '100px 24px' }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>📰</div>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 32, marginBottom: 12 }}>Article not found</h2>
        <Link to="/journal" className="btn btn-primary">Back to Journal</Link>
      </div>
    );
  }

  const related = getRelatedPosts(post, 3);

  function renderBlock(block, i) {
    switch (block.type) {
      case 'h2':
        return <h2 key={i}>{block.text}</h2>;
      case 'quote':
        return <blockquote key={i}>{block.text}</blockquote>;
      default:
        return <p key={i}>{block.text}</p>;
    }
  }

  return (
    <div className="page-wrapper">
      <div className="container" style={{ paddingBottom: 80 }}>
        {/* Back */}
        <button
          onClick={() => navigate('/journal')}
          style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: 'var(--text-muted)', marginBottom: 32, transition: 'color 0.15s' }}
          onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text-primary)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-muted)'; }}
        >
          <ArrowLeft size={16} /> Back to Journal
        </button>

        {/* Hero */}
        <motion.div
          className="blog-details-hero"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <img
            src={post.coverImage}
            alt={post.title}
            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1000&q=70'; }}
          />
          <div className="blog-details-hero-overlay" />
          <div className="blog-details-hero-content">
            <span
              style={{
                display: 'inline-block', marginBottom: 16,
                padding: '4px 14px', background: 'rgba(232,75,44,0.3)',
                color: '#fff', fontSize: 11, fontWeight: 700, letterSpacing: '0.1em',
                textTransform: 'uppercase', borderRadius: 'var(--radius-pill)',
                border: '1px solid rgba(232,75,44,0.4)',
              }}
            >
              {post.category}
            </span>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(28px, 4vw, 52px)', color: '#fff', fontWeight: 400, lineHeight: 1.1, maxWidth: 700 }}>
              {post.title}
            </h1>
          </div>
        </motion.div>

        {/* Meta */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 48, flexWrap: 'wrap' }}>
          <img
            src={post.author.avatar}
            alt={post.author.name}
            style={{ width: 48, height: 48, borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--border)' }}
            onError={(e) => { e.target.style.display = 'none'; }}
          />
          <div>
            <div style={{ fontWeight: 600, fontSize: 15 }}>{post.author.name}</div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{post.author.role}</div>
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 24, fontSize: 13, color: 'var(--text-muted)', flexWrap: 'wrap' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Calendar size={14} />
              {new Date(post.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Clock size={14} /> {post.readingTime} min read
            </span>
          </div>
        </div>

        {/* Content */}
        <article className="blog-details-content">
          <p style={{ fontSize: 18, fontFamily: 'var(--font-serif)', fontStyle: 'italic', color: 'var(--text-secondary)', marginBottom: 32 }}>
            {post.excerpt}
          </p>
          {post.content.map((block, i) => renderBlock(block, i))}
        </article>

        {/* Related */}
        <div style={{ marginTop: 80 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 28, fontWeight: 400 }}>More Stories</h3>
            <Link to="/journal" style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 14, color: 'var(--primary)', fontWeight: 600 }}>
              All articles <ChevronRight size={15} />
            </Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}>
            {related.map((r) => (
              <Link key={r.id} to={`/journal/${r.slug}`} style={{ display: 'block', background: 'var(--surface)', borderRadius: 'var(--radius-xl)', overflow: 'hidden', border: '1px solid var(--border)', transition: 'transform 0.25s, box-shadow 0.25s' }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}
              >
                <img
                  src={r.coverImage}
                  alt={r.title}
                  style={{ width: '100%', height: 160, objectFit: 'cover' }}
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=70'; }}
                />
                <div style={{ padding: 20 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--primary)', marginBottom: 8 }}>
                    {r.category}
                  </div>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: 17, lineHeight: 1.3, marginBottom: 8 }}>
                    {r.title}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                    {r.readingTime} min read
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
