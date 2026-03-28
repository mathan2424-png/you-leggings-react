import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { newArrivalProducts } from '../data.js';
import { slugifyProductName } from '../productUtils.js';

export default function NewArrivalsPage({ navigate }) {
  function handleCardClick(slug, e) {
    if (e.target.closest('.shop-product-link')) return;
    navigate('product', { product: slug });
  }

  return (
    <section className="section page-view new-arrivals-page" id="new-arrivals-page" style={{ display: 'block' }}>
      <div className="page-main arrivals-main" style={{ backgroundImage: 'none', backgroundColor: '#9f9f9f' }}>
        <div className="hero-overlay"></div>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url("/images/bg-less/_DSC8984-Photoroom.png")', backgroundSize: 'auto 110%', backgroundPosition: 'right 100% top 50%', backgroundRepeat: 'no-repeat', transform: 'scaleX(-1)', zIndex: 2 }}></div>
        <div className="container page-main-content">
          <span className="hero-subtitle">Latest Drop</span>
          <h1 className="hero-title">New Arrivals <br />Just Landed</h1>
        </div>
      </div>

      <div className="container page-body">
        <div className="text-center">
          <span className="section-subtitle">Season Edit</span>
          <h2 className="section-title">Fresh Styles This Month</h2>
        </div>
        <div className="arrivals-layout">
          <div className="products-grid arrivals-products-grid">
            {newArrivalProducts.map((p, idx) => {
              const slug = slugifyProductName(p.name) + (idx > 0 && newArrivalProducts.slice(0, idx).some((x) => slugifyProductName(x.name) === slugifyProductName(p.name)) ? `-${idx}` : '');
              const realSlug = slugifyProductName(p.name);
              return (
                <div key={idx} className="product-card shop-product-card"
                  style={{ cursor: 'pointer' }} onClick={(e) => handleCardClick(realSlug, e)}>
                  <div className="product-image">
                    <img src={p.image} alt={p.alt} />
                  </div>
                  <div className="product-details shop-product-details">
                    <p className="shop-product-category">{p.category}</p>
                    <h3 className="product-name">{p.name}</h3>
                    <div className="shop-product-bottom">
                      <div className="product-price">{p.price}</div>
                      <a href={`?page=product&product=${realSlug}`} className="shop-product-link"
                        onClick={(e) => { e.preventDefault(); e.stopPropagation(); navigate('product', { product: realSlug }); }}>Add to Cart</a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="product-pagination">
            <button className="page-btn"><ChevronLeft className="page-btn-icon" size={18} /></button>
            <button className="page-btn active">1</button>
            <button className="page-btn">2</button>
            <button className="page-btn"><ChevronRight className="page-btn-icon" size={18} /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
