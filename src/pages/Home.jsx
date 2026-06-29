import { Link } from 'react-router-dom';
import './Home.css';
import weldingPartnerImg from '../assets/welding_partner.png';

const featuredProducts = [
  {
    id: 1,
    category: 'Welding Machines',
    name: 'SAIWELD ARC 400G IGBT',
    desc: 'Heavy duty IGBT model welding machine, ideal for industrial and professional use.',
    image: '/products/arc400g.jpg',
    bg: 'linear-gradient(135deg, #fff3e0, #ffe0b2)',
  },
  {
    id: 2,
    category: 'MIG Welding',
    name: 'SAI WELD MIG 400 IJ',
    desc: 'Professional MIG welding machine with advanced inverter technology for precision work.',
    image: '/products/mig400.jpg',
    bg: 'linear-gradient(135deg, #fff8e1, #ffecb3)',
  },
  {
    id: 3,
    category: 'Welding Machine',
    name: 'ARC 630 I IGBT TYPE',
    desc: 'Heavy capacity IGBT type arc welding machine built for demanding industrial applications.',
    image: '/products/arc630.jpg',
    bg: 'linear-gradient(135deg, #fbe9e7, #ffccbc)',
  },
  {
    id: 4,
    category: 'Power Tools',
    name: 'KEN Power Tools',
    desc: 'Professional grade sander, angle grinder, polisher, and cutter tools range.',
    image: '/products/ken_grinder.png',
    bg: 'linear-gradient(135deg, #ede7f6, #d1c4e9)',
  },
  {
    id: 5,
    category: 'Industrial V-Belts',
    name: "ENDURA HI-TECH V-Belts",
    desc: "High-performance industrial 'V' belts suitable for all major industrial machinery.",
    image: '/products/v_belts.jpg',
    bg: 'linear-gradient(135deg, #fce4ec, #f8bbd0)',
  },
  {
    id: 6,
    category: 'MIG Accessories',
    name: 'MIG Torch & Spares',
    desc: 'Complete range of MIG torch accessories and spare parts for all welding setups.',
    image: '/products/mig_torch.jpg',
    bg: 'linear-gradient(135deg, #e8f5e9, #c8e6c9)',
  },
];

const whyFeatures = [
  {
    icon: '🏆',
    title: 'Authorized Dealer',
    desc: 'Official authorized dealer for SaiWeld, KEN Power Tools and other premium industrial brands in Kerala.',
  },
  {
    icon: '🚚',
    title: 'Fast Delivery',
    desc: 'Quick delivery across all of Kerala and Kochi with reliable logistics partners.',
  },
  {
    icon: '🔧',
    title: 'After-Sales Support',
    desc: 'Dedicated service and technical support team to keep your equipment running at peak efficiency.',
  },
  {
    icon: '💰',
    title: 'Competitive Pricing',
    desc: 'Best market prices on all welding equipment, consumables and safety products. No compromise on quality.',
  },
];

const brands = [
  { icon: '⚡', name: 'SaiWeld' },
  { icon: '🔧', name: 'KEN Tools' },
  { icon: '⚙️', name: 'Endura' },
  { icon: '🔩', name: 'Koreweld' },
  { icon: '🛡️', name: 'Unbrako' },
  { icon: '🔬', name: 'Schifler' },
];

export default function Home() {
  return (
    <main>
      {/* HERO */}
      <section className="hero" id="hero">
        <div className="hero-bg-image" aria-hidden="true"></div>
        <div className="hero-overlay" aria-hidden="true"></div>
        <div className="hero-particles" aria-hidden="true">
          {[1,2,3,4,5,6].map(n => <div key={n} className="particle"></div>)}
        </div>

        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-badge">
              <span className="hero-badge-dot"></span>
              Kerala's #1 Welding Equipment Dealer
            </div>
            <h1 className="hero-title">
              Authorized
              <span className="highlight">Welding Equipment</span>
              Distributor in Kerala
            </h1>
            <p className="hero-subtitle">
              Authorized dealer of SaiWeld welding machines, power tools, industrial V-belts, 
              welding consumables and safety products — serving all of Kerala from Kochi.
            </p>
            <div className="hero-actions">
              <Link to="/products" className="btn-primary" id="hero-products-btn">
                Explore Products →
              </Link>
              <Link to="/contact" className="btn-secondary" style={{ color: 'rgba(255,255,255,0.9)', borderColor: 'rgba(255,255,255,0.4)' }} id="hero-contact-btn">
                Get in Touch
              </Link>
            </div>

            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">500+</span>
                <span className="stat-label">Products</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">6+</span>
                <span className="stat-label">Top Brands</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">15+</span>
                <span className="stat-label">Years Trust</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">Kerala</span>
                <span className="stat-label">Wide Reach</span>
              </div>
            </div>
          </div>

          {/* Hero Visual Card */}
          <div className="hero-visual">
            <div className="hero-card-stack">
              <div className="hero-card-bg"></div>
              <div className="hero-main-card">
                <div className="hero-card-icon">⚡</div>
                <h3 className="hero-card-title">Sai Weld Expert</h3>
                <p className="hero-card-desc">
                  Complete range of professional welding machines and industrial equipment
                </p>
                <div className="hero-card-tags">
                  <span className="hero-tag">MIG Welding</span>
                  <span className="hero-tag">ARC Welding</span>
                  <span className="hero-tag">Power Tools</span>
                  <span className="hero-tag">V-Belts</span>
                </div>
              </div>

              <div className="floating-badge badge-1">
                <div className="badge-icon">🏆</div>
                <div>
                  <div className="badge-text">Top Rated</div>
                  <div className="badge-sub">Kerala Dealer</div>
                </div>
              </div>

              <div className="floating-badge badge-2">
                <div className="badge-icon">✅</div>
                <div>
                  <div className="badge-text">Authorized</div>
                  <div className="badge-sub">Dealer Partner</div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </section>

      {/* SERVICES STRIP */}
      <section className="services-strip">
        <div className="strip-inner">
          {[
            { icon: '🚚', title: 'Pan Kerala Delivery', desc: 'Fast shipping across Kerala' },
            { icon: '✅', title: 'Genuine Products', desc: '100% authentic brands' },
            { icon: '🔧', title: 'Expert Support', desc: 'Technical assistance' },
            { icon: '💰', title: 'Best Prices', desc: 'Competitive market rates' },
          ].map((item, i) => (
            <div key={i} className="strip-item">
              <div className="strip-icon">{item.icon}</div>
              <div className="strip-text">
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="section products-preview" id="products-preview">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">What We Offer</span>
            <h2 className="section-title">Our <span>Featured Products</span></h2>
            <div className="orange-divider"></div>
            <p className="section-desc">
              From high-performance welding machines to industrial tools and safety equipment — 
              we stock everything your workshop needs.
            </p>
          </div>

          <div className="products-grid">
            {featuredProducts.map((product) => (
              <article key={product.id} className="product-card" id={`product-card-${product.id}`}>
                <div className="product-img-wrap" style={{ background: product.bg }}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-real-img"
                    loading="lazy"
                  />
                  <div className="product-img-overlay"></div>
                  <Link to="/products" className="product-view-btn">View Details →</Link>
                </div>
                <div className="product-body">
                  <p className="product-category">{product.category}</p>
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-desc">{product.desc}</p>
                </div>
              </article>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <Link to="/products" className="btn-primary" id="view-all-products-btn">
              View All Products →
            </Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section why-us" id="why-us">
        <div className="container">
          <div className="why-grid">
            <div className="why-visual">
              <div className="why-image-main">
                <img src={weldingPartnerImg} className="why-img" alt="SaiWeld Welding Partner" />
              </div>
              <div className="why-badge-floating">
                <div className="why-badge-num">15+</div>
                <div className="why-badge-label">Years of Experience</div>
              </div>
            </div>

            <div className="why-content">
              <span className="section-tag">Why Ess Square?</span>
              <h2 className="section-title" style={{ textAlign: 'left', marginTop: '12px' }}>
                Kerala's Most Trusted <span>Welding Partner</span>
              </h2>
              <div className="orange-divider" style={{ margin: '16px 0' }}></div>
              <p className="section-desc" style={{ textAlign: 'left', maxWidth: 'none', marginBottom: '0' }}>
                With over 15 years of serving industries across Kerala, Ess Square Enterprises 
                has established itself as the most reliable industrial equipment dealer in Ernakulam.
              </p>

              <div className="why-features">
                {whyFeatures.map((feat, i) => (
                  <div key={i} className="why-feature">
                    <div className="why-feature-icon">{feat.icon}</div>
                    <div className="why-feature-text">
                      <h4>{feat.title}</h4>
                      <p>{feat.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: '40px' }}>
                <Link to="/about" className="btn-primary" id="learn-more-btn">
                  Learn More About Us →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BRANDS */}
      <section className="brands-section" id="brands">
        <div className="container">
          <p className="brands-title">Our Trusted Brands & Partners</p>
          <div className="brands-row">
            {brands.map((brand, i) => (
              <div key={i} className="brand-chip">
                <span className="brand-chip-icon">{brand.icon}</span>
                {brand.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section" id="cta">
        <div className="container">
          <div className="cta-inner">
            <h2 className="cta-title">Ready to Power Up Your Workshop?</h2>
            <p className="cta-desc">
              Get the best welding machines and industrial equipment delivered right to your doorstep across Kerala.
            </p>
            <div className="cta-actions">
              <Link to="/contact" className="btn-white" id="cta-contact-btn">
                📞 Call Now: +91 94470 53315
              </Link>
              <Link to="/products" className="btn-secondary" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.5)' }} id="cta-products-btn">
                Browse Products
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
