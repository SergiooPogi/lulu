// Fixed Listing.jsx - Simple & Clean
import React, { useState } from "react";

const Listing = ({ onNavigateToLanding, onNavigateToOrders, onAddOrder }) => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [selectedCar, setSelectedCar] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const hondaCars = [
    {
      id: 1,
      name: "Honda Civic Type R",
      price: "$43,795",
      horsepower: "315 HP",
      acceleration: "5.4s",
      topSpeed: "169 mph",
      image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      description: "The ultimate front-wheel drive performance machine with track-proven capabilities.",
      category: "Performance"
    },
    {
      id: 2,
      name: "Honda Accord Hybrid",
      price: "$32,545",
      horsepower: "204 HP",
      acceleration: "7.2s",
      topSpeed: "125 mph",
      image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80",
      description: "Sophisticated hybrid sedan with exceptional fuel efficiency and premium features.",
      category: "Hybrid"
    },
    {
      id: 3,
      name: "Honda CR-V Sport",
      price: "$36,600",
      horsepower: "190 HP",
      acceleration: "8.0s",
      topSpeed: "118 mph",
      image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?ixlib=rb-4.0.3&auto=format&fit=crop&w=2064&q=80",
      description: "Versatile SUV with sporty styling and advanced hybrid technology.",
      category: "SUV"
    },
    {
      id: 4,
      name: "Honda Pilot TrailSport",
      price: "$48,350",
      horsepower: "285 HP",
      acceleration: "7.0s",
      topSpeed: "115 mph",
      image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2071&q=80",
      description: "A rugged, family-ready SUV with all-terrain capabilities and spacious 3-row seating.",
      category: "SUV"
    },
  ];

  const categories = ["all", "Performance", "Hybrid", "SUV"];

  const filteredCars = hondaCars.filter(car => {
    const matchesCategory = selectedCategory === "all" || car.category === selectedCategory;
    const matchesSearch = car.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="nav-content">
          <div className="nav-logo">
            <span className="logo-icon">H</span>
            Honda Premium
          </div>
          <div className="nav-actions">
            <button className="btn btn-secondary" onClick={onNavigateToOrders}>
              My Orders
            </button>
            <button className="btn btn-primary" onClick={onNavigateToLanding}>
              Back to Home
            </button>
          </div>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <div className="hero-text" style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
            <h1 className="hero-title">Honda Premium Lineup</h1>
            <p className="hero-subtitle">
              Discover our complete range of innovative Honda vehicles
            </p>
          </div>
        </div>
      </section>

      <section className="filter-section">
        <div className="filter-content">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search Honda models..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <div className="search-icon">🔍</div>
          </div>
          <div className="filter-tabs">
            {categories.map(category => (
              <button
                key={category}
                className={`filter-tab ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category === "all" ? "All Models" : category}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="cars-section">
        <div className="cars-container">
          <div className="cars-header">
            <h2 className="section-title">
              {selectedCategory === "all" ? "All Models" : `${selectedCategory} Models`}
            </h2>
            <p className="section-subtitle">
              {filteredCars.length} {filteredCars.length === 1 ? 'model' : 'models'} found
            </p>
          </div>

          {filteredCars.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 0' }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🚗</div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '0.5rem' }}>
                No models found
              </h3>
              <p style={{ color: 'var(--gray-600)', marginBottom: '2rem' }}>
                Try adjusting your search criteria
              </p>
              <button 
                className="btn btn-primary"
                onClick={() => { setSearchTerm(""); setSelectedCategory("all"); }}
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="cars-grid">
              {filteredCars.map(car => (
                <div key={car.id} className="car-card">
                  <img src={car.image} alt={car.name} className="car-image" />
                  <div className="car-content">
                    <div className="car-header">
                      <h3 className="car-name">{car.name}</h3>
                      <div className="car-price">{car.price}</div>
                    </div>
                    <p className="car-description">{car.description}</p>
                    <div className="car-specs">
                      <div className="spec">
                        <span className="spec-value">{car.horsepower}</span>
                        <span className="spec-label">Power</span>
                      </div>
                      <div className="spec">
                        <span className="spec-value">{car.acceleration}</span>
                        <span className="spec-label">0-60 mph</span>
                      </div>
                      <div className="spec">
                        <span className="spec-value">{car.topSpeed}</span>
                        <span className="spec-label">Top Speed</span>
                      </div>
                    </div>
                    <button 
                      className="btn btn-primary"
                      style={{ width: '100%' }}
                      onClick={() => {
                        setSelectedCar(car);
                        setShowOrderModal(true);
                      }}
                    >
                      Configure & Order
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {showOrderModal && selectedCar && (
        <OrderModal 
          car={selectedCar}
          onConfirm={(orderData) => {
            onAddOrder({
              car: selectedCar,
              customer: orderData,
              status: "pending",
              orderDate: new Date().toISOString()
            });
            setShowOrderModal(false);
          }}
          onClose={() => setShowOrderModal(false)}
        />
      )}
    </div>
  );
};

const OrderModal = ({ car, onConfirm, onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      alert("Please fill in all required fields");
      return;
    }
    onConfirm(formData);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: '600' }}>Inquire About {car.name}</h3>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer' }}>
            ✕
          </button>
        </div>

        <div style={{ background: 'var(--gray-50)', borderRadius: '8px', padding: '1rem', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <img src={car.image} alt={car.name} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px' }} />
            <div>
              <h4 style={{ fontWeight: '600', marginBottom: '0.25rem' }}>{car.name}</h4>
              <p style={{ color: 'var(--gray-600)' }}>{car.price}</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name *</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              className="form-input"
              placeholder="John Doe"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email Address *</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
              className="form-input"
              placeholder="john@example.com"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Phone Number *</label>
            <input
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
              className="form-input"
              placeholder="+1 (555) 123-4567"
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
            <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
              Submit Order
            </button>
            <button type="button" onClick={onClose} className="btn btn-secondary" style={{ flex: 1 }}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Listing;