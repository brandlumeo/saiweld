import { Link } from 'react-router-dom';
import './About.css';
import aboutWeldingImg from '../assets/about_welding.png';

const services = [
  {
    icon: '⚡',
    title: 'Welding Equipments',
    desc: 'Full range of ARC, MIG, and TIG welding machines from top manufacturers including SaiWeld, suitable for all industrial applications.',
  },
  {
    icon: '🛡️',
    title: 'Industrial Safety Products',
    desc: 'Comprehensive safety gear including welding helmets, gloves, aprons, goggles, and protective clothing for every workspace.',
  },
  {
    icon: '🔩',
    title: 'Welding Consumables',
    desc: 'High-quality welding electrodes, wires, and rods including Koreweld brand consumables for long-lasting welds.',
  },
  {
    icon: '⚙️',
    title: 'Industrial V-Belts',
    desc: 'Endura Hi-Tech industrial V-belts for all major machinery — durable, reliable, and available in all standard sizes.',
  },
  {
    icon: '🔦',
    title: 'MIG Torch & Spares',
    desc: 'Complete MIG torch kits and replacement spares — contact tips, nozzles, liners, and gas diffusers for all welding machine brands.',
  },
  {
    icon: '🛠️',
    title: 'Power Tools',
    desc: 'KEN Power Tools range: angle grinders, polishers, sanders, and cutters for fabrication, construction, and automotive industries.',
  },
];

const values = [
  { icon: '🏆', title: 'Quality First', desc: 'We only supply genuine, certified products from authorized manufacturers.' },
  { icon: '🤝', title: 'Customer Trust', desc: 'Building long-term relationships through honest advice and reliable service.' },
  { icon: '⚡', title: 'Efficiency', desc: 'Quick processing and fast delivery so your work never has to stop.' },
  { icon: '🌍', title: 'Pan-Kerala Reach', desc: 'Covering all districts of Kerala for seamless procurement and support.' },
];

export default function About() {
  return (
    <main className="page-wrapper">
      {/* PAGE HERO */}
      <section className="page-hero" id="about-hero">
        <div className="container">
          <span className="page-hero-tag">Who We Are</span>
          <h1>About <span>Ess Square</span> Enterprises</h1>
          <p>
            Kerala's most trusted welding equipment dealer, committed to delivering industrial 
            excellence to workshops and factories across Ernakulam and beyond.
          </p>
        </div>
      </section>

      {/* ABOUT INTRO */}
      <section className="section about-intro" id="our-story">
        <div className="container">
          <div className="about-intro-grid">
            {/* Visual */}
            <div className="about-image-wrap">
              <div className="about-main-img">
                <img src={aboutWeldingImg} className="about-img" alt="SaiWeld About Us" />
              </div>
              <div className="about-img-badge">
                <span className="about-img-badge-num">15+</span>
                <span className="about-img-badge-text">Years in Business</span>
              </div>
            </div>

            {/* Content */}
            <div className="about-text-content">
              <span className="section-tag">Our Story</span>
              <h2 className="section-title" style={{ textAlign: 'left', marginTop: '12px' }}>
                Leading <span>Welding Machine</span> Dealer in Kerala
              </h2>
              <div className="orange-divider" style={{ margin: '16px 0' }}></div>

              <p className="about-story-text">
                <strong>Ess Square Enterprises</strong> is the leading welding machine dealer in Kerala, 
                headquartered in Ernakulam. We have been serving industries, workshops, and professionals 
                across Kochi and all of Kerala with genuine industrial equipment for over 15 years.
              </p>
              <p className="about-story-text">
                We are the authorized dealer for <strong>SaiWeld</strong> welding machines, <strong>KEN Power Tools</strong>, 
                <strong> Endura Hi-Tech V-belts</strong>, <strong>Koreweld</strong> welding electrodes, 
                <strong> Schifler</strong> Hammer Drill bits, <strong>Unbrako</strong> High Tensile bolts, and 
                <strong> Broach Cutter</strong> Magnetic Drilling Machines in Kerala.
              </p>
              <p className="about-story-text">
                Our mission is simple: deliver the right product at the right price with unmatched 
                after-sales service, ensuring your operations run without interruption.
              </p>

              <div className="about-highlights">
                <div className="highlight-box">
                  <span className="highlight-box-num">500+</span>
                  <span className="highlight-box-label">Products Available</span>
                </div>
                <div className="highlight-box">
                  <span className="highlight-box-num">6+</span>
                  <span className="highlight-box-label">Premium Brands</span>
                </div>
                <div className="highlight-box">
                  <span className="highlight-box-num">1000+</span>
                  <span className="highlight-box-label">Happy Customers</span>
                </div>
                <div className="highlight-box">
                  <span className="highlight-box-num">14</span>
                  <span className="highlight-box-label">Districts Served</span>
                </div>
              </div>

              <Link to="/contact" className="btn-primary" id="about-contact-btn">
                Get In Touch →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES / CATEGORIES */}
      <section className="section about-services" id="our-services">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">What We Deal In</span>
            <h2 className="section-title">Our Product <span>Categories</span></h2>
            <div className="orange-divider"></div>
            <p className="section-desc">
              We specialize in a comprehensive range of industrial and welding equipment to serve 
              all types of manufacturing and fabrication requirements.
            </p>
          </div>
          <div className="services-grid">
            {services.map((s, i) => (
              <div key={i} className="service-card" id={`service-card-${i + 1}`}>
                <div className="service-icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="section about-values" id="our-values">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Our Core Values</span>
            <h2 className="section-title">What Drives <span>Our Work</span></h2>
            <div className="orange-divider"></div>
          </div>
          <div className="values-grid">
            {values.map((v, i) => (
              <div key={i} className="value-card" id={`value-card-${i + 1}`}>
                <span className="value-icon">{v.icon}</span>
                <h4>{v.title}</h4>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section" id="about-cta">
        <div className="container">
          <div className="cta-inner">
            <h2 className="cta-title">Let's Work Together</h2>
            <p className="cta-desc">
              Whether you need welding machines, power tools, or safety equipment — 
              we have what you need at the best prices in Kerala.
            </p>
            <div className="cta-actions">
              <Link to="/contact" className="btn-white" id="about-cta-btn">
                📞 Call: +91 94470 53315
              </Link>
              <Link to="/products" className="btn-secondary" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.5)' }} id="about-products-btn">
                View Products
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
