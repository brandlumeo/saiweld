import { useState } from 'react';
import { Link } from 'react-router-dom';
import './About.css';
import './Products.css';

const categories = [
  { id: 'all', label: 'All Products' },
  { id: 'welding-machines', label: 'Welding Machines' },
  { id: 'mig', label: 'MIG Machines' },
  { id: 'power-tools', label: 'Power Tools' },
  { id: 'v-belts', label: 'Industrial V-Belts' },
  { id: 'consumables', label: 'Consumables' },
  { id: 'safety', label: 'Safety Products' },
];

const products = [
  {
    id: 1,
    cat: 'welding-machines',
    badge: 'Best Seller',
    image: '/products/arc400g.jpg',
    bg: 'linear-gradient(135deg, #fff3e0, #ffe0b2)',
    category: 'Welding Machine',
    name: 'SAIWELD ARC 400G IGBT',
    desc: 'Heavy duty IGBT model ARC welding machine. Smooth arc with low spatter. Suitable for both thin and thick metals.',
    tags: ['IGBT Technology', '400A Output', 'Industrial Grade'],
  },
  {
    id: 2,
    cat: 'welding-machines',
    badge: 'Top Rated',
    image: '/products/arc630.jpg',
    bg: 'linear-gradient(135deg, #fbe9e7, #ffccbc)',
    category: 'Welding Machine',
    name: 'SAI WELD ARC 630 I IGBT',
    desc: 'High-capacity IGBT type welding machine for heavy industrial applications. Designed for continuous professional use.',
    tags: ['630A Output', 'Heavy Duty', 'IGBT Model'],
  },
  {
    id: 3,
    cat: 'mig',
    badge: 'New',
    image: '/products/mig400.jpg',
    bg: 'linear-gradient(135deg, #fff8e1, #ffecb3)',
    category: 'MIG Welding',
    name: 'SAI WELD MIG 400 IJ',
    desc: 'Professional MIG welding machine with advanced inverter technology. Perfect for wire feeding and precision applications.',
    tags: ['MIG / MAG', '400A Output', 'Inverter Type'],
  },
  {
    id: 4,
    cat: 'mig',
    badge: '',
    image: '/products/mig_torch.jpg',
    bg: 'linear-gradient(135deg, #e8f5e9, #c8e6c9)',
    category: 'MIG Accessories',
    name: 'MIG Torch & Spares Kit',
    desc: 'Complete MIG torch kit with contact tips, nozzles, gas diffusers, and liners. Compatible with all major brands.',
    tags: ['Complete Kit', 'Multi-Brand Fit', 'Durable'],
  },
  {
    id: 5,
    cat: 'power-tools',
    badge: 'Popular',
    image: '/products/ken_grinder.png',
    bg: 'linear-gradient(135deg, #ede7f6, #d1c4e9)',
    category: 'Power Tools',
    name: 'KEN Angle Grinder',
    desc: 'Professional-grade angle grinder for cutting, grinding, and polishing. Robust motor with ergonomic design.',
    tags: ['KEN Brand', 'Professional', 'Heavy Duty'],
  },
  {
    id: 6,
    cat: 'power-tools',
    badge: '',
    image: '/products/ken_polisher.png',
    bg: 'linear-gradient(135deg, #e3f2fd, #bbdefb)',
    category: 'Power Tools',
    name: 'KEN Polisher / Sander',
    desc: 'Versatile polishing and sanding machine for auto, marine, and industrial surface finishing requirements.',
    tags: ['Variable Speed', 'Multi-Use', 'KEN Brand'],
  },
  {
    id: 7,
    cat: 'v-belts',
    badge: 'Premium',
    image: '/products/v_belts.jpg',
    bg: 'linear-gradient(135deg, #fce4ec, #f8bbd0)',
    category: 'Industrial V-Belts',
    name: 'ENDURA HI-TECH Industrial V-Belts',
    desc: "High performance industrial 'V' belts in all standard sizes. Excellent durability for demanding industrial machinery.",
    tags: ['All Sizes', 'Industrial Grade', 'Endura Brand'],
  },
  {
    id: 8,
    cat: 'consumables',
    badge: '',
    image: '/products/electrodes.png',
    bg: 'linear-gradient(135deg, #f3e5f5, #e1bee7)',
    category: 'Welding Consumables',
    name: 'KOREWELD Electrodes',
    desc: 'Koreweld branded welding electrodes for MMA/SMAW welding. Consistent arc quality and excellent slag detachment.',
    tags: ['Koreweld', 'MMA/SMAW', 'Various Grades'],
  },
  {
    id: 9,
    cat: 'consumables',
    badge: '',
    image: '/products/drill_bits.png',
    bg: 'linear-gradient(135deg, #e8eaf6, #c5cae9)',
    category: 'Drill & Cutting',
    name: 'Schifler Hammer Drill Bits',
    desc: 'Schifler brand SDS/TCT hammer drill bits for masonry, concrete, and rock drilling applications.',
    tags: ['Schifler Brand', 'SDS & TCT', 'Professional'],
  },
  {
    id: 10,
    cat: 'safety',
    badge: 'Essential',
    image: '/products/safety_gear.png',
    bg: 'linear-gradient(135deg, #e0f7fa, #b2ebf2)',
    category: 'Safety Products',
    name: 'Industrial Safety Gear',
    desc: 'Complete industrial safety product range: helmets, gloves, safety goggles, aprons, and full-body protection.',
    tags: ['CE Certified', 'Full Range', 'Industrial Grade'],
  },
  {
    id: 11,
    cat: 'welding-machines',
    badge: '',
    image: '/products/magnetic_drill.png',
    bg: 'linear-gradient(135deg, #fff3e0, #ffe082)',
    category: 'Magnetic Drilling',
    name: 'Broach Cutter Magnetic Drill',
    desc: 'Magnetic drilling machine with broach cutters for precision hole-making in structural steel and heavy metal fabrication.',
    tags: ['Magnetic Base', 'Broach Cutter', 'Precision'],
  },
  {
    id: 12,
    cat: 'consumables',
    badge: '',
    image: '/products/bolts.png',
    bg: 'linear-gradient(135deg, #fafafa, #f5f5f5)',
    category: 'High Tensile Fasteners',
    name: 'UNBRAKO High Tensile Bolts',
    desc: 'Unbrako brand high tensile bolts, nuts and fasteners for critical structural and industrial applications.',
    tags: ['Unbrako', 'High Tensile', 'All Grades'],
  },
  {
    id: 13,
    cat: 'welding-machines',
    badge: 'Popular',
    image: '/products/sai_arc200.jpg',
    bg: 'linear-gradient(135deg, #fff3e0, #ffe0b2)',
    category: 'Welding Machine',
    name: 'SAI WELD ARC 200',
    desc: 'High-performance ARC 200 welding machine. Compact, lightweight, and highly efficient for everyday welding tasks.',
    tags: ['ARC Welding', '200A Output', 'Reliable Performance'],
  },
  {
    id: 14,
    cat: 'welding-machines',
    badge: 'Heavy Duty',
    image: '/products/sai_arc200_mosfet.jpg',
    bg: 'linear-gradient(135deg, #fbe9e7, #ffccbc)',
    category: 'Welding Machine',
    name: 'SAI WELD ARC 200 MOSFET',
    desc: 'Premium MOSFET technology ARC welding machine. Superior arc stability and power efficiency for professional welding.',
    tags: ['MOSFET Technology', '200A Output', 'High Efficiency'],
  },
  {
    id: 15,
    cat: 'welding-machines',
    badge: 'Popular',
    image: '/products/tig_arc200.jpg',
    bg: 'linear-gradient(135deg, #fff3e0, #ffe0b2)',
    category: 'TIG Welding',
    name: 'SAIWELD TIG/ARC 200',
    desc: 'Dual function TIG and ARC inverter welding machine. Compact design, perfect for precision stainless steel and steel welding.',
    tags: ['TIG / MMA', '200A Output', 'Inverter Type'],
  },
  {
    id: 16,
    cat: 'welding-machines',
    badge: 'Premium',
    image: '/products/tig_torch.jpg',
    bg: 'linear-gradient(135deg, #fff8e1, #ffecb3)',
    category: 'TIG Accessories',
    name: 'SAI WELD WP-17V TIG Torch',
    desc: 'Heavy-duty WP-17V TIG welding torch assembly with standard cable hose. Compatible with most TIG/ARC inverter welding machines.',
    tags: ['WP-17V', 'TIG Torch', 'With Cable Hose'],
  },
  {
    id: 17,
    cat: 'welding-machines',
    badge: 'Heavy Duty',
    image: '/products/tig315bp.jpg',
    bg: 'linear-gradient(135deg, #fbe9e7, #ffccbc)',
    category: 'TIG Welding',
    name: 'SAIWELD TIG 315BP AC/DC',
    desc: 'Professional AC/DC TIG welding machine with pulse controls and heavy-duty trolley. Ideal for high-precision aluminum and steel welding.',
    tags: ['AC / DC TIG', 'Pulse Controls', 'Aluminum Welding'],
  },
  {
    id: 18,
    cat: 'welding-machines',
    badge: 'New',
    image: '/products/tig300a.jpg',
    bg: 'linear-gradient(135deg, #e8f5e9, #c8e6c9)',
    category: 'TIG Welding',
    name: 'SAIWELD TIG 300A',
    desc: '300A high-capacity TIG and ARC inverter welder. Superior arc stability and performance for professional metal fabrication.',
    tags: ['300A Output', 'TIG / ARC', 'High Efficiency'],
  },
  {
    id: 19,
    cat: 'welding-machines',
    badge: 'Advanced',
    image: '/products/tig200a_mos.jpg',
    bg: 'linear-gradient(135deg, #ede7f6, #d1c4e9)',
    category: 'TIG Welding',
    name: 'SAIWELD TIG 200A MOSFET',
    desc: 'Premium MOSFET technology TIG and MMA inverter welder. Excellent stability and high efficiency for thin sheet metal works.',
    tags: ['MOSFET Tech', '200A Output', 'Precision Arc'],
  },
  {
    id: 20,
    cat: 'safety',
    badge: 'New',
    image: '/products/safety_shoes.jpg',
    bg: 'linear-gradient(135deg, #fff3e0, #ffe0b2)',
    category: 'Safety Footwear',
    name: 'HILSON Industrial Safety Shoes',
    desc: 'Premium quality steel-toe safety shoes with orange inner lining. Slip-resistant and puncture-resistant, perfect for industrial environments.',
    tags: ['Steel Toe', 'Hilson Brand', 'Slip Resistant'],
  },
  {
    id: 21,
    cat: 'safety',
    badge: 'Popular',
    image: '/products/safety_helmet.jpg',
    bg: 'linear-gradient(135deg, #fffde7, #fff9c4)',
    category: 'Head Protection',
    name: 'VENTRA Industrial Safety Helmet',
    desc: 'Highly durable, impact-resistant safety helmet with adjustable head strap. Certified for protection in construction and heavy workshops.',
    tags: ['Impact Resistant', 'Ventra Brand', 'CE Certified'],
  },
  {
    id: 22,
    cat: 'safety',
    badge: 'Essential',
    image: '/products/safety_harness.jpg',
    bg: 'linear-gradient(135deg, #e3f2fd, #bbdefb)',
    category: 'Fall Protection',
    name: 'Dual Hook Safety Harness & Lanyard',
    desc: 'Full-body safety harness with dual large snap hooks and shock-absorbing lanyard. Highly reliable fall protection for height works.',
    tags: ['Full Body', 'Dual Hook', 'Fall Arrest'],
  },
  {
    id: 23,
    cat: 'welding-machines',
    badge: 'Heavy Duty',
    image: '/products/plasma_torch_p80.jpg',
    bg: 'linear-gradient(135deg, #ede7f6, #d1c4e9)',
    category: 'Plasma Accessories',
    name: 'P80 Plasma Cutting Torch (Hose Assembly)',
    desc: 'Professional P80 style plasma cutter torch with high-density cable hose. Designed for high-current plasma cutting machines.',
    tags: ['P80 Style', 'Plasma Torch', 'Cutting Hose'],
  },
  {
    id: 24,
    cat: 'welding-machines',
    badge: 'New',
    image: '/products/plasma_torch_accessories.jpg',
    bg: 'linear-gradient(135deg, #e8f5e9, #c8e6c9)',
    category: 'Plasma Accessories',
    name: 'Plasma Cutting Torch Roller Guide & Spares',
    desc: 'Roller guide attachment for P80 plasma torch to maintain uniform cutting height. Durable brass construction with height adjustment.',
    tags: ['Roller Guide', 'P80 Torch Fit', 'Brass Body'],
  },
  {
    id: 25,
    cat: 'safety',
    badge: 'New',
    image: '/products/respirator_mask.jpg',
    bg: 'linear-gradient(135deg, #fff3e0, #ffe0b2)',
    category: 'Respiratory Protection',
    name: 'Industrial Double-Filter Respirator Mask',
    desc: 'Professional dual-filter respiratory dust/gas mask. Soft silicone facepiece with high-efficiency filtration canisters for maximum safety.',
    tags: ['Dual Filter', 'Gas & Dust Protection', 'Silicone Facepiece'],
  },
  {
    id: 26,
    cat: 'safety',
    badge: 'Popular',
    image: '/products/gloves_mma.jpg',
    bg: 'linear-gradient(135deg, #ede7f6, #d1c4e9)',
    category: 'Welding Gloves',
    name: 'MMA Split Leather Welding Gloves',
    desc: 'Premium orange split leather welding gloves with extended cuffs. Heat resistant, durable and comfortable for heavy MMA/arc welding.',
    tags: ['MMA Weld', 'Split Leather', 'Heat Resistant'],
  },
  {
    id: 27,
    cat: 'safety',
    badge: 'Essential',
    image: '/products/welding_goggles.jpg',
    bg: 'linear-gradient(135deg, #e8f5e9, #c8e6c9)',
    category: 'Eye Protection',
    name: 'Industrial Flip-up Welding Goggles',
    desc: 'Classic flip-up welding goggles with dual protective lenses. Ventilation ports prevent fogging; elastic strap ensures secure fit.',
    tags: ['Flip-up', 'Dual Lens', 'Anti-Fog'],
  },
  {
    id: 28,
    cat: 'safety',
    badge: 'Premium',
    image: '/products/gloves_esab.jpg',
    bg: 'linear-gradient(135deg, #fce4ec, #f8bbd0)',
    category: 'Welding Gloves',
    name: 'ESAB Heavy Duty Welding Gloves',
    desc: 'Genuine ESAB brand heavy duty leather welding gloves. Superior abrasion resistance and thermal protection for professional fabricators.',
    tags: ['ESAB Brand', 'Heavy Duty', 'Thermal Protection'],
  },
  {
    id: 29,
    cat: 'welding-machines',
    badge: 'Professional',
    image: '/products/cutting_torch.jpg',
    bg: 'linear-gradient(135deg, #e8eaf6, #c5cae9)',
    category: 'Gas Equipment',
    name: 'Manual Gas Cutting Blowpipe / Torch',
    desc: 'Heavy duty injector style manual gas cutting blowpipe. Compatible with star/weld craft tips for oxy-acetylene and oxy-LPG cutting.',
    tags: ['Oxy-Fuel', 'Injector Type', 'Star/Weld Craft'],
  },
  {
    id: 30,
    cat: 'welding-machines',
    badge: 'New',
    image: '/products/co2_regulator.jpg',
    bg: 'linear-gradient(135deg, #fff3e0, #ffe0b2)',
    category: 'Gas Equipment',
    name: 'CO2 Gas Regulator Flowmeter with Heater',
    desc: 'Heavy-duty CO2 pressure regulator and flowmeter with built-in electric heater to prevent freezing. Delivers precise gas flow for MIG welding.',
    tags: ['CO2 Regulator', 'Flowmeter', 'With Heater'],
  },
  {
    id: 31,
    cat: 'consumables',
    badge: 'Premium',
    image: '/products/electrodes_chosun.jpg',
    bg: 'linear-gradient(135deg, #fffde7, #fff9c4)',
    category: 'Welding Consumables',
    name: 'Cho Sun Stainless Steel Electrodes',
    desc: 'Premium Cho Sun brand stainless steel welding electrodes (NC-308L, NC-316L). Offers excellent arc stability and smooth slag removal.',
    tags: ['Cho Sun Brand', 'Stainless Steel', 'NC-308L / NC-316L'],
  },
  {
    id: 32,
    cat: 'safety',
    badge: 'Essential',
    image: '/products/welding_helmet.jpg',
    bg: 'linear-gradient(135deg, #e3f2fd, #bbdefb)',
    category: 'Safety Products',
    name: 'Auto-Darkening Welding Helmet',
    desc: 'Solar-powered auto-darkening welding helmet with adjustable shade controls. Protects eyes and face from harmful UV/IR radiation.',
    tags: ['Auto-Darkening', 'Solar Powered', 'Shade Adjustable'],
  },
];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered = activeCategory === 'all'
    ? products
    : products.filter(p => p.cat === activeCategory);

  return (
    <main className="page-wrapper products-page">
      {/* PAGE HERO */}
      <section className="page-hero" id="products-hero">
        <div className="container">
          <span className="page-hero-tag">Our Catalog</span>
          <h1>Explore Our <span>Products</span></h1>
          <p>
            Browse our comprehensive range of welding machines, power tools, industrial equipment, 
            safety products, and consumables — all from trusted brands.
          </p>
        </div>
      </section>

      {/* FILTER BAR */}
      <div className="filter-bar" id="products-filter">
        <div className="filter-inner">
          <span className="filter-label">Filter:</span>
          {categories.map(cat => (
            <button
              key={cat.id}
              id={`filter-${cat.id}`}
              className={`filter-btn ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
          <span className="products-count">
            Showing <span>{filtered.length}</span> products
          </span>
        </div>
      </div>

      {/* PRODUCTS GRID */}
      <section className="products-section" id="products-grid">
        <div className="container">
          <div className="full-products-grid">
            {filtered.length > 0 ? (
              filtered.map(product => (
                <article key={product.id} className="full-product-card" id={`product-${product.id}`}>
                  {product.badge && (
                    <span className="product-badge">{product.badge}</span>
                  )}
                  <div className="full-product-img" style={{ background: product.bg }}>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="product-real-img"
                      loading="lazy"
                    />
                    <div className="product-img-shine"></div>
                  </div>
                  <div className="full-product-body">
                    <p className="full-product-category">{product.category}</p>
                    <h3 className="full-product-name">{product.name}</h3>
                    <p className="full-product-desc">{product.desc}</p>
                    <div className="full-product-tags">
                      {product.tags.map((tag, i) => (
                        <span key={i} className="full-product-tag">{tag}</span>
                      ))}
                    </div>
                    <a href="tel:+919447053315" className="enquire-btn" id={`enquire-${product.id}`}>
                      📞 Enquire Now
                    </a>
                  </div>
                </article>
              ))
            ) : (
              <div className="no-results">
                <div className="no-results-icon">🔍</div>
                <h3>No products found in this category.</h3>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section" id="products-cta">
        <div className="container">
          <div className="cta-inner">
            <h2 className="cta-title">Can't Find What You Need?</h2>
            <p className="cta-desc">
              We have an even wider range of products. Contact us and our experts will 
              help you find the right equipment for your specific requirements.
            </p>
            <div className="cta-actions">
              <Link to="/contact" className="btn-white" id="products-cta-btn">
                📞 Contact Us Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
