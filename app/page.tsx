"use client";

import Link from "next/link";
import { QRCodeCanvas } from "qrcode.react";
import { useState, useEffect } from "react";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showAllPackages, setShowAllPackages] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // All packages data
  const allPackages = [
    // Hill Stations
    { name: "मनाली", price: "₹12,999", image: "🏔️", description: "Adventure Capital of Himachal", rating: "4.8★", category: "hill", duration: "4 Days", discount: "20%", originalPrice: "₹16,250" },
    { name: "शिमला", price: "₹10,999", image: "🌲", description: "Queen of Hills", rating: "4.6★", category: "hill", duration: "3 Days", discount: "15%", originalPrice: "₹12,940" },
    { name: "नैनीताल", price: "₹8,999", image: "🏞️", description: "Lake District of India", rating: "4.5★", category: "hill", duration: "3 Days", discount: "10%", originalPrice: "₹9,999" },
    { name: "गुलमर्ग", price: "₹15,999", image: "⛷️", description: "Meadow of Flowers", rating: "4.9★", category: "hill", duration: "5 Days", discount: "25%", originalPrice: "₹21,332" },
    
    // Beaches
    { name: "गोवा", price: "₹15,999", image: "🏖️", description: "Beach Paradise & Nightlife", rating: "4.9★", category: "beach", duration: "5 Days", discount: "30%", originalPrice: "₹22,856" },
    { name: "केरल", price: "₹18,999", image: "🏝️", description: "God's Own Country", rating: "4.7★", category: "beach", duration: "6 Days", discount: "20%", originalPrice: "₹23,749" },
    { name: "अंडमान", price: "₹25,999", image: "🐠", description: "Tropical Paradise", rating: "4.9★", category: "beach", duration: "7 Days", discount: "25%", originalPrice: "₹34,665" },
    { name: "पुरी", price: "₹7,999", image: "🌊", description: "Spiritual Beach Town", rating: "4.3★", category: "beach", duration: "3 Days", discount: "10%", originalPrice: "₹8,888" },
    
    // Heritage
    { name: "जयपुर", price: "₹14,999", image: "🏰", description: "Pink City", rating: "4.7★", category: "heritage", duration: "4 Days", discount: "20%", originalPrice: "₹18,749" },
    { name: "आगरा", price: "₹8,999", image: "🕌", description: "City of Taj", rating: "4.8★", category: "heritage", duration: "2 Days", discount: "15%", originalPrice: "₹10,587" },
    { name: "उदयपुर", price: "₹16,999", image: "🏯", description: "City of Lakes", rating: "4.8★", category: "heritage", duration: "5 Days", discount: "25%", originalPrice: "₹22,665" },
    { name: "वाराणसी", price: "₹9,999", image: "🕉️", description: "Spiritual Capital", rating: "4.6★", category: "heritage", duration: "3 Days", discount: "10%", originalPrice: "₹11,110" },
    
    // Wildlife
    { name: "रणथंभोर", price: "₹17,999", image: "🐯", description: "Royal Bengal Tigers", rating: "4.9★", category: "wildlife", duration: "4 Days", discount: "20%", originalPrice: "₹22,499" },
    { name: "काजीरंगा", price: "₹19,999", image: "🦏", description: "One-Horned Rhinos", rating: "4.8★", category: "wildlife", duration: "5 Days", discount: "25%", originalPrice: "₹26,665" },
    { name: "जिम कॉर्बेट", price: "₹13,999", image: "🐘", description: "Oldest National Park", rating: "4.7★", category: "wildlife", duration: "3 Days", discount: "15%", originalPrice: "₹16,469" },
    { name: "पेरियार", price: "₹15,999", image: "🐘", description: "Elephant Reserve", rating: "4.6★", category: "wildlife", duration: "4 Days", discount: "10%", originalPrice: "₹17,777" },
    
    // Luxury
    { name: "मालदीव", price: "₹65,999", image: "🌴", description: "Luxury Overwater Villa", rating: "5.0★", category: "luxury", duration: "5 Days", discount: "30%", originalPrice: "₹94,284" },
    { name: "दुबई", price: "₹55,999", image: "🗼", description: "City of Gold", rating: "4.9★", category: "luxury", duration: "4 Days", discount: "25%", originalPrice: "₹74,665" },
    { name: "स्विट्जरलैंड", price: "₹89,999", image: "🏔️", description: "Alpine Paradise", rating: "5.0★", category: "luxury", duration: "7 Days", discount: "35%", originalPrice: "₹138,460" },
    { name: "बाली", price: "₹45,999", image: "🌺", description: "Island of Gods", rating: "4.8★", category: "luxury", duration: "6 Days", discount: "30%", originalPrice: "₹65,713" },
    
    // Pilgrimage
    { name: "द्वारिका", price: "₹11,999", image: "🛕", description: "Lord Krishna's Kingdom", rating: "4.8★", category: "pilgrimage", duration: "3 Days", discount: "15%", originalPrice: "₹14,117" },
    { name: "अमृतसर", price: "₹7,999", image: "✨", description: "Golden Temple", rating: "4.9★", category: "pilgrimage", duration: "2 Days", discount: "10%", originalPrice: "₹8,888" },
    { name: "तिरुपति", price: "₹9,999", image: "⛰️", description: "Sacred Hills", rating: "4.7★", category: "pilgrimage", duration: "3 Days", discount: "10%", originalPrice: "₹11,110" },
    { name: "बोधगया", price: "₹10,999", image: "🪷", description: "Buddhist Pilgrimage", rating: "4.6★", category: "pilgrimage", duration: "3 Days", discount: "15%", originalPrice: "₹12,940" },
  ];

  // Filter packages based on selected category
  const filteredPackages = selectedCategory === "all" 
    ? allPackages 
    : allPackages.filter(pkg => pkg.category === selectedCategory);
  
  const displayedPackages = showAllPackages ? filteredPackages : filteredPackages.slice(0, 6);

  const categories = [
    { id: "all", name: "सभी पैकेज", icon: "🌍" },
    { id: "hill", name: "पहाड़ियाँ", icon: "🏔️" },
    { id: "beach", name: "समुद्र तट", icon: "🏖️" },
    { id: "heritage", name: "ऐतिहासिक", icon: "🏰" },
    { id: "wildlife", name: "वन्यजीव", icon: "🐯" },
    { id: "luxury", name: "लग्जरी", icon: "💎" },
    { id: "pilgrimage", name: "तीर्थ स्थल", icon: "🛕" },
  ];

  return (
    <div>
      {/* Navbar */}
      <nav style={{
        position: "fixed",
        top: 0,
        width: "100%",
        padding: mobileMenuOpen ? "1rem 2rem" : scrolled ? "0.8rem 2rem" : "1.2rem 2rem",
        background: scrolled ? "rgba(255,255,255,0.98)" : "white",
        backdropFilter: scrolled ? "blur(10px)" : "none",
        boxShadow: scrolled ? "0 4px 20px rgba(0,0,0,0.1)" : "0 2px 10px rgba(0,0,0,0.05)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        zIndex: 1000,
        transition: "all 0.3s ease"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <span style={{ fontSize: "2rem", animation: "spin 3s linear infinite" }}>✈️</span>
          <span style={{ fontSize: "1.5rem", fontWeight: "bold", background: "linear-gradient(135deg, #667eea, #764ba2)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Trip<span style={{ color: "#ff6b6b", WebkitTextFillColor: "#ff6b6b" }}>Book</span>
          </span>
        </div>

        {/* Desktop Menu */}
        <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
          <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
            {["Home", "Packages", "Destinations", "Offers", "Contact"].map((item) => (
              <Link key={item} href="#" style={{
                textDecoration: "none",
                color: "#333",
                fontWeight: "500",
                transition: "color 0.3s",
                position: "relative",
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = "#667eea"}
              onMouseLeave={(e) => e.currentTarget.style.color = "#333"}
              >
                {item}
                {item === "Offers" && (
                  <span style={{
                    position: "absolute",
                    top: "-10px",
                    right: "-15px",
                    background: "#ff6b6b",
                    color: "white",
                    fontSize: "10px",
                    padding: "2px 6px",
                    borderRadius: "10px"
                  }}>Hot</span>
                )}
              </Link>
            ))}
          </div>
          
          <Link href="/login" style={{
  background: "linear-gradient(135deg, #667eea, #764ba2)",
  padding: "0.5rem 1.2rem",
  borderRadius: "25px",
  color: "white",
  textDecoration: "none",
  fontWeight: "bold"
}}>
  Login / Signup
</Link>
        </div>
      </nav>

      {/* Hero */}
      <div style={{
        marginTop: "70px",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        color: "white",
        padding: "6rem 2rem",
        textAlign: "center",
        position: "relative",
        overflow: "hidden"
      }}>
        {/* Animated background shapes */}
        <div style={{
          position: "absolute",
          top: "-50%",
          right: "-10%",
          width: "300px",
          height: "300px",
          background: "rgba(255,255,255,0.1)",
          borderRadius: "50%",
          animation: "float 6s ease-in-out infinite"
        }} />
        <div style={{
          position: "absolute",
          bottom: "-30%",
          left: "-5%",
          width: "200px",
          height: "200px",
          background: "rgba(255,255,255,0.1)",
          borderRadius: "50%",
          animation: "float 8s ease-in-out infinite reverse"
        }} />
        
        <div style={{ position: "relative", zIndex: 2 }}>
          <h1 style={{
            fontSize: "3rem",
            marginBottom: "1rem",
            animation: "fadeInUp 0.8s ease-out"
          }}>
            अपने सपनों की यात्रा बुक करें
          </h1>
          <p style={{
            fontSize: "1.2rem",
            opacity: 0.95,
            animation: "fadeInUp 0.8s ease-out 0.2s backwards"
          }}>
            ✨ 2000+ गंतव्य • Best Price Guaranteed • Easy EMI Available ✨
          </p>
          <div style={{
            marginTop: "2rem",
            display: "flex",
            gap: "1rem",
            justifyContent: "center",
            flexWrap: "wrap",
            animation: "fadeInUp 0.8s ease-out 0.4s backwards"
          }}>
            <input 
              type="text" 
              placeholder="Where do you want to go?"
              style={{
                padding: "1rem 1.5rem",
                width: "300px",
                border: "none",
                borderRadius: "50px",
                fontSize: "1rem",
                outline: "none"
              }}
            />
            <button style={{
              background: "#ff6b6b",
              border: "none",
              padding: "1rem 2rem",
              borderRadius: "50px",
              color: "white",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "transform 0.3s"
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
            >
              Search Packages →
            </button>
          </div>
          <div style={{
            display: "flex",
            justifyContent: "center",
            gap: "2rem",
            marginTop: "2rem",
            fontSize: "0.9rem"
          }}>
            <span>✓ Flexible Cancellation</span>
            <span>✓ Best Price Guarantee</span>
            <span>✓ 24/7 Support</span>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px,1fr))",
        gap: "2rem",
        padding: "3rem",
        background: "white",
        textAlign: "center",
        borderBottom: "1px solid #eee"
      }}>
        <div>
          <h3 style={{ fontSize: "2rem", color: "#667eea" }}>50,000+</h3>
          <p>Happy Customers</p>
        </div>
        <div>
          <h3 style={{ fontSize: "2rem", color: "#667eea" }}>2000+</h3>
          <p>Travel Packages</p>
        </div>
        <div>
          <h3 style={{ fontSize: "2rem", color: "#667eea" }}>100+</h3>
          <p>Destinations</p>
        </div>
        <div>
          <h3 style={{ fontSize: "2rem", color: "#667eea" }}>4.8★</h3>
          <p>Customer Rating</p>
        </div>
      </div>

      {/* Destinations with Categories */}
      <div style={{ padding: "4rem 3rem", background: "#f8f9fa" }}>
        <h2 style={{ 
          textAlign: "center", 
          fontSize: "2.5rem",
          marginBottom: "0.5rem",
          background: "linear-gradient(135deg, #667eea, #764ba2)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent"
        }}>
          🌟 Explore Our Travel Packages 🌟
        </h2>
        <p style={{ textAlign: "center", color: "#666", marginBottom: "2rem" }}>
          Discover amazing destinations with exclusive deals and discounts
        </p>

        {/* Category Filters */}
        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "1rem",
          flexWrap: "wrap",
          marginBottom: "3rem"
        }}>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedCategory(cat.id);
                setShowAllPackages(false);
              }}
              style={{
                padding: "0.8rem 1.5rem",
                background: selectedCategory === cat.id ? "linear-gradient(135deg, #667eea, #764ba2)" : "white",
                border: selectedCategory === cat.id ? "none" : "2px solid #667eea",
                borderRadius: "50px",
                color: selectedCategory === cat.id ? "white" : "#667eea",
                cursor: "pointer",
                fontWeight: "bold",
                fontSize: "1rem",
                transition: "all 0.3s ease",
                boxShadow: selectedCategory === cat.id ? "0 5px 15px rgba(102,126,234,0.4)" : "none"
              }}
            >
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>

        {/* Packages Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(350px,1fr))",
          gap: "2rem",
          marginTop: "2rem",
          maxWidth: "1400px",
          marginLeft: "auto",
          marginRight: "auto"
        }}>
          {displayedPackages.map((pkg, i) => {
            // Generate UPI payment link
            const amount = pkg.price.replace("₹","").replace(/,/g,"");
            const upiLink = `upi://pay?pa=Q624421997@ybl&pn=TripBook&am=${amount}&cu=INR&tn=Booking for ${pkg.name}`;

            return (
              <div key={i} style={{
                background: "white",
                borderRadius: "20px",
                overflow: "hidden",
                boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                transition: "transform 0.3s, box-shadow 0.3s",
                cursor: "pointer",
                position: "relative"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-10px)";
                e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.15)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.1)";
              }}
              >
                {/* Discount Badge */}
                <div style={{
                  position: "absolute",
                  top: "20px",
                  right: "20px",
                  background: "#ff6b6b",
                  color: "white",
                  padding: "5px 12px",
                  borderRadius: "20px",
                  fontWeight: "bold",
                  fontSize: "0.9rem",
                  zIndex: 1,
                  boxShadow: "0 2px 5px rgba(0,0,0,0.2)"
                }}>
                  {pkg.discount} OFF
                </div>

                <div style={{ 
                  fontSize: "5rem", 
                  textAlign: "center",
                  padding: "2rem",
                  background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)"
                }}>{pkg.image}</div>

                <div style={{ padding: "1.5rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
                    <h3 style={{ fontSize: "1.5rem", margin: 0 }}>{pkg.name}</h3>
                    <div style={{ color: "#ffc107", fontWeight: "bold" }}>
                      {pkg.rating}
                    </div>
                  </div>
                  
                  <p style={{ color: "#666", marginBottom: "1rem" }}>{pkg.description}</p>
                  
                  <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem", fontSize: "0.9rem", color: "#888" }}>
                    <span>📅 {pkg.duration}</span>
                    <span>📍 {pkg.category}</span>
                  </div>

                  <div style={{ marginBottom: "1rem" }}>
                    <span style={{ fontSize: "1rem", color: "#888", textDecoration: "line-through" }}>{pkg.originalPrice}</span>
                    <span style={{ fontSize: "1.8rem", fontWeight: "bold", color: "#ff6b6b", marginLeft: "0.5rem" }}>{pkg.price}</span>
                    <span style={{ fontSize: "0.9rem", color: "#888" }}> / person</span>
                  </div>

                  {/* QR Code for Payment */}
                  <div style={{
                    background: "#f8f9fa",
                    padding: "1rem",
                    borderRadius: "15px",
                    textAlign: "center",
                    marginTop: "1rem"
                  }}>
                    <QRCodeCanvas value={upiLink} size={120} style={{ margin: "0 auto" }} />
                    <p style={{ 
                      fontSize: "0.8rem", 
                      color: "#666",
                      marginTop: "0.5rem",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "0.5rem"
                    }}>
                      <span>📱</span> Scan QR to Book Now <span>✅</span>
                    </p>
                  </div>

                  <button style={{
                    width: "100%",
                    marginTop: "1rem",
                    padding: "0.8rem",
                    background: "linear-gradient(135deg, #667eea, #764ba2)",
                    border: "none",
                    borderRadius: "10px",
                    color: "white",
                    fontWeight: "bold",
                    cursor: "pointer",
                    transition: "opacity 0.3s"
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.opacity = "0.9"}
                  onMouseLeave={(e) => e.currentTarget.style.opacity = "1"}
                  >
                    Book Now → {pkg.price}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* View More Button */}
        {filteredPackages.length > 6 && (
          <div style={{ textAlign: "center", marginTop: "3rem" }}>
            <button
              onClick={() => setShowAllPackages(!showAllPackages)}
              style={{
                padding: "1rem 2.5rem",
                background: "white",
                border: "2px solid #667eea",
                borderRadius: "50px",
                color: "#667eea",
                fontSize: "1rem",
                fontWeight: "bold",
                cursor: "pointer",
                transition: "all 0.3s ease"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "linear-gradient(135deg, #667eea, #764ba2)";
                e.currentTarget.style.color = "white";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "white";
                e.currentTarget.style.color = "#667eea";
              }}
            >
              {showAllPackages ? "Show Less ↑" : `View All ${filteredPackages.length} Packages ↓`}
            </button>
          </div>
        )}
      </div>

      {/* Special Offers Banner */}
      <div style={{
        background: "linear-gradient(135deg, #ff6b6b, #ee5a24)",
        padding: "3rem",
        textAlign: "center",
        color: "white"
      }}>
        <h2 style={{ fontSize: "2rem", marginBottom: "1rem" }}>🎉 Special Festival Offer 🎉</h2>
        <p style={{ fontSize: "1.2rem", marginBottom: "1.5rem" }}>Get additional 10% off on bookings above ₹50,000 | Use Code: <strong style={{ background: "rgba(255,255,255,0.2)", padding: "5px 10px", borderRadius: "5px" }}>FEST10</strong></p>
        <button style={{
          padding: "1rem 2rem",
          background: "white",
          border: "none",
          borderRadius: "50px",
          color: "#ff6b6b",
          fontWeight: "bold",
          fontSize: "1rem",
          cursor: "pointer"
        }}>
          Grab Offer Now →
        </button>
      </div>

      {/* Footer */}
      <footer style={{
        background: "#1a1a2e",
        color: "white",
        padding: "3rem 2rem",
        textAlign: "center"
      }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px,1fr))",
          gap: "2rem",
          maxWidth: "1200px",
          margin: "0 auto"
        }}>
          <div>
            <h3 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>✈️ TripBook</h3>
            <p>Your trusted travel partner since 2020</p>
            <p>Making travel dreams come true!</p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <p>About Us</p>
            <p>Terms & Conditions</p>
            <p>Privacy Policy</p>
            <p>Cancellation Policy</p>
          </div>
          <div>
            <h4>Contact Us</h4>
            <p>📞 +91 98765 43210</p>
            <p>📞 +91 87654 32109</p>
            <p>✉️ support@tripbook.com</p>
            <p>✉️ bookings@tripbook.com</p>
          </div>
          <div>
            <h4>Payment Methods</h4>
            <p>UPI • Credit Card • Debit Card • Net Banking • EMI</p>
            <div style={{ display: "flex", gap: "1rem", fontSize: "2rem", justifyContent: "center", marginTop: "1rem" }}>
              <span>💳</span> <span>🏦</span> <span>📱</span> <span>💰</span>
            </div>
          </div>
        </div>
        <hr style={{ margin: "2rem 0", borderColor: "#333" }} />
        <p>© 2025 TripBook | All Rights Reserved | Made with ❤️ for travelers</p>
      </footer>

      {/* Add CSS animations */}
      <style jsx>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes reverse {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(20px); }
        }
        @media (max-width: 768px) {
          .navbar-links {
            display: none;
          }
          h1 {
            font-size: 2rem !important;
          }
          input {
            width: 200px !important;
          }
        }
      `}</style>
    </div>
  );
}