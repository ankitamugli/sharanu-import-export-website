
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import "./App.css";

const phone = "919686867552";
const email = "sharanuimportandexport77@gmail.com";

const address =
  "Halsi Traders, Mumbai-Hyderabad National Highway 65, Talmadgi, Tq. Chitguppa, Dist. Bidar, Karnataka 585329";

// PRODUCT CATEGORIES
const categories = [
  "Stone & Granite",
  "Agricultural Products",
  "Handicrafts & Home Decor",
  "Pharmaceuticals & Healthcare"
];

// FRONTEND FALLBACK PRODUCTS
const fallbackProducts = [
  {
    id: 1,
    name: "Stone Aggregate 12mm",
    category: categories[0],
    image: "https://images.unsplash.com/photo-1628834556573-d7c48e735883?w=600&auto=format&fit=crop&q=60",
    description: "Quality 12mm stone aggregate suitable for concrete work, construction projects, building foundations and infrastructure development. Available for bulk supply enquiries.",
    specifications: "Product: Stone Aggregate | Size: 12mm | Application: Concrete & Construction | Quantity: On Enquiry"
  },
  {
    id: 2,
    name: "Stone Aggregate 14mm",
    category: categories[0],
    image: "https://images.unsplash.com/photo-1738225735247-ef3e83a58d8a?w=600&auto=format&fit=crop&q=60",
    description: "14mm stone aggregate suitable for construction, concrete production, road development and infrastructure projects. Supply and quantity can be discussed according to buyer requirements.",
    specifications: "Product: Stone Aggregate | Size: 14mm | Application: Construction & Road Work | Quantity: On Enquiry"
  },
  {
    id: 3,
    name: "Stone Aggregate 20mm",
    category: categories[0],
    image: 
    "https://media.istockphoto.com/id/1464944456/photo/aggregate-20mm.webp?a=1&b=1&s=612x612&w=0&k=20&c=NUals11bPLWOojFN76ZUtW9j5r37jkpbZguxf5lODFU=",
    description: "20mm stone aggregate for concrete production, foundations, road construction and other civil engineering applications. Suitable for construction and infrastructure requirements.",
    specifications: "Product: Stone Aggregate | Size: 20mm | Application: Concrete, Foundations & Roads | Quantity: On Enquiry"
  },
  {
    id: 4,
    name: "Granite",
    category: categories[0],
    image: 
"https://5.imimg.com/data5/SELLER/Default/2023/2/JB/YF/NF/180786064/granite-stone-slab.webp",    description: "Natural granite suitable for flooring, countertops, wall cladding, commercial spaces and architectural projects. Colour, finish, dimensions and availability can be discussed according to customer requirements.",
    specifications: "Product: Natural Granite | Finish: On Enquiry | Colour: On Enquiry | Dimensions: On Enquiry"
  },
  {
    id: 5,
    name: "Soya (Soybean)",
    category: categories[1],
    image: "https://images.unsplash.com/photo-1639843606783-b2f9c50a7468?w=600&auto=format&fit=crop&q=60",
    description: "Soybean is an important agricultural commodity used in food processing, oil production, animal feed and other industries. Quality, quantity and packaging requirements can be discussed for trade enquiries.",
    specifications: "Product: Soybean | Category: Agricultural Product | Quality: On Enquiry | Packaging: On Enquiry"
  },
  {
    id: 6,
    name: "Rice",
    category: categories[1],
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=900&q=85",
    description: "Rice for domestic and international food markets, wholesale distribution and commercial supply. Variety, grain quality, packaging and order quantity can be discussed according to buyer requirements.",
    specifications: "Product: Rice | Variety: On Enquiry | Packaging: On Enquiry | Quantity: On Enquiry"
  },
  {
    id: 7,
    name: "Toor Dal (Split)",
    category: categories[1],
    image: "https://images.unsplash.com/photo-1612869538502-b5baa439abd7?w=600&auto=format&fit=crop&q=60",
    description: "Toor Dal (Split), also known as split pigeon peas, is a popular pulse used in everyday food preparation and food distribution. Available for business enquiries based on quality, packaging and quantity requirements.",
    specifications: "Product: Toor Dal (Split) | Category: Pulses | Quality: On Enquiry | Packaging: On Enquiry"
  },
  {
    id: 12,
    name: "Cotton",
    category: categories[1],
    image: "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=900&q=85",
    description: "Cotton is an important agricultural commodity used in the textile and garment industry. Grade, fibre quality, packaging and bulk quantity can be discussed according to buyer and market requirements.",
    specifications: "Product: Raw Cotton | Category: Agricultural Product | Grade & Quality: On Enquiry | Packaging: On Enquiry | Quantity: On Enquiry"
  },
  {
    id: 8,
    name: "Handicraft Products",
    category: categories[2],
    image: "https://images.openai.com/static-rsc-4/OtX8rTpHpba2BWNWqKKEP5s0sXKBGQqmRqVK9BWHcqiVUFEeWJFUtzj5T2scn_yVDpGNPXY6P9J8adnKY-fwc86on9r5wFuWfo7InAoJP_UKIB4cYki-Q7TInoQGPzyJe-fYkiqXCtJ99L3WLLLz_oG1W41tmTAqh-gNWokb60vq8oJxm9Zs8pL0aO5849nh?purpose=fullsize",
    description: "Traditional and decorative handicraft products showcasing artistic designs and craftsmanship. Suitable for gifting, retail stores, home decoration and commercial markets. Product designs and materials can be discussed.",
    specifications: "Product: Handicraft Products | Material: On Enquiry | Design: On Enquiry | Packaging: On Enquiry"
  },
  {
    id: 9,
    name: "Home Decor Products",
    category: categories[2],
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85",
    description: "Decorative home and interior products designed to enhance residential and commercial spaces. Suitable for home furnishing retailers, interior businesses, gifting and wholesale enquiries.",
    specifications: "Product: Home Decor | Design: On Enquiry | Material: On Enquiry | Quantity: On Enquiry"
  },
  {
    id: 10,
    name: "Pharmaceutical Products",
    category: categories[3],
    image: "https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&w=900&q=85",
    description: "Pharmaceutical products for eligible domestic and international trade enquiries. Product range, availability, packaging and documentation are subject to applicable licences, regulatory approvals and destination-country requirements.",
    specifications: "Product: Pharmaceutical Products | Documentation: As Applicable | Licences & Approvals: Subject to Regulatory Requirements"
  },
  {
    id: 11,
    name: "Healthcare Products",
    category: categories[3],
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=85",
    description: "Healthcare-related products and medical supplies for eligible business enquiries. Product details, specifications, packaging and availability can be discussed subject to applicable quality standards, licences and regulatory requirements.",
    specifications: "Product: Healthcare Products | Specifications: On Enquiry | Compliance: Subject to Applicable Regulations"
  }
];

// FAQ
const faqs = [
  {
    question: "Which products does Sharanu Import & Export offer?",
    answer: "Our catalogue includes Stone Aggregate 12mm, 14mm and 20mm, Granite, Agricultural Products such as Soya, Rice, Toor Dal Split and Cotton, Handicrafts & Home Decor, and Pharmaceuticals & Healthcare Products."
  },
  {
    question: "Do you provide both import and export services?",
    answer: "We accept import and export business enquiries. Contact us to discuss product availability and your requirements."
  },
  {
    question: "How can I request product pricing?",
    answer: "Select a product and submit the enquiry form or contact us directly through WhatsApp."
  },
  {
    question: "Do you supply products internationally?",
    answer: "We welcome enquiries from international buyers. Shipping, destination and product availability can be discussed with our team."
  },
  {
    question: "Are pharmaceutical and healthcare products subject to regulations?",
    answer: "Yes. Pharmaceutical and healthcare product supply is subject to applicable licences, approvals, documentation and regulatory requirements."
  },
  {
    question: "How can I contact your company?",
    answer: "Call +91 9686867552, email sharanuimportandexport77@gmail.com, or send your enquiry through our website or WhatsApp."
  }
];

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeFaq, setActiveFaq] = useState(null);
  const [adminOpen, setAdminOpen] = useState(false);
  const [enquiries, setEnquiries] = useState([]);

  // BACKEND PRODUCT STATES
  const [products, setProducts] = useState(fallbackProducts);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState("");

  // FETCH PRODUCTS FROM SPRING BOOT
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/products");

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        const updatedProducts = data.map((product) => {
          const oldProduct = fallbackProducts.find(
            (item) => item.id === product.id
          );

          return {
            ...product,
            image: product.image || oldProduct?.image || "",
            description: product.description || oldProduct?.description || "",
            specifications:
              product.specifications || oldProduct?.specifications || ""
          };
        });

        // Keep new frontend products visible even if they are not in MySQL yet.
        const productsMissingFromBackend = fallbackProducts.filter(
          (fallbackProduct) =>
            !data.some((backendProduct) => backendProduct.id === fallbackProduct.id)
        );

        setProducts([...updatedProducts, ...productsMissingFromBackend]);
      } catch (error) {
        console.error("Product API Error:", error);
        setApiError("Unable to connect to backend. Showing local products.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // SEARCH AND CATEGORY FILTER
  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.category.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  // WHATSAPP
  const sendWhatsApp = (message) => {
    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  // ENQUIRY FORM - CURRENTLY WHATSAPP
  const handleEnquiry = (event) => {
    event.preventDefault();

    const form = new FormData(event.target);

    const enquiry = {
      name: form.get("name"),
      email: form.get("email"),
      product: form.get("product"),
      message: form.get("message")
    };

    setEnquiries((previous) => [...previous, enquiry]);

    sendWhatsApp(
      `New Website Enquiry\nName: ${enquiry.name}\nEmail: ${enquiry.email}\nProduct: ${enquiry.product}\nMessage: ${enquiry.message}`
    );

    event.target.reset();

    alert("Enquiry prepared. Please send it in WhatsApp to complete your request.");
  };

  return (
    <>
      <Navbar />

      {/* 1. HOME */}
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="hero-tag">SHARANU IMPORT & EXPORT</span>
          <h1>
            Connecting India
            <br />
            <span>To The World</span>
          </h1>
          <p>
            Your trusted business partner for quality products
            and international import & export enquiries.
          </p>
          <div className="hero-buttons">
            <a href="#products" className="primary-btn">Explore Products</a>
            <a href="#contact" className="secondary-btn">Contact Us</a>
          </div>
        </div>
      </section>

      {/* 2. ABOUT US */}
      <section className="section about" id="about">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=1000&q=85"
            alt="International cargo containers"
          />
        </div>
        <div className="about-content">
          <span className="section-label">ABOUT OUR COMPANY</span>
          <h2>Building Global Business Connections</h2>
          <p>
            SHARANU IMPORT & EXPORT aims to connect businesses
            with a diverse range of products across international
            markets. Our catalogue includes stone aggregates
            in 12mm, 14mm and 20mm sizes, granite, agricultural
            products such as soya, rice, toor dal split and cotton,
            handicrafts, home decor, pharmaceuticals and
            healthcare products.
          </p>
          <p>
            We focus on product quality, transparent communication
            and reliable business relationships.
          </p>
          <a href="#contact" className="primary-btn">Connect With Us</a>
        </div>
      </section>

      {/* 3. PRODUCT CATALOGUE */}
      <section className="section products" id="products">
        <div className="section-heading">
          <span className="section-label">OUR PRODUCT RANGE</span>
          <h2>Quality Products For Global Markets</h2>
          <p>
            Explore our selected product catalogue for domestic
            and international business enquiries.
          </p>
        </div>

        <h3 className="catalogue-title">All Products ({products.length})</h3>

        <div className="product-controls">
          <input
            type="search"
            placeholder="Search products or categories..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="All">All Categories</option>
            {categories.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </div>

        {loading && <p>Loading products...</p>}
        {apiError && <p>{apiError}</p>}

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <img src={product.image} alt={product.name} loading="lazy" />
              <div className="product-info">
                <span>{product.category}</span>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <button className="text-btn" onClick={() => setSelectedProduct(product)}>
                  View Details →
                </button>
                <button
                  className="text-btn"
                  onClick={() =>
                    sendWhatsApp(
                      `I am interested in ${product.name}. Please share pricing and availability details.`
                    )
                  }
                >
                  Enquire Now →
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <p className="empty-message">No matching products found.</p>
        )}
      </section>

      {/* PRODUCT DETAILS */}
      {selectedProduct && (
        <div className="modal-overlay" onClick={() => setSelectedProduct(null)}>
          <div className="product-modal" onClick={(event) => event.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedProduct(null)}>×</button>
            <img src={selectedProduct.image} alt={selectedProduct.name} />
            <span className="section-label">{selectedProduct.category}</span>
            <h2>{selectedProduct.name}</h2>
            <p>{selectedProduct.description}</p>
            <p>{selectedProduct.specifications}</p>
            <button
              className="primary-btn"
              onClick={() =>
                sendWhatsApp(`Please share quotation and availability for ${selectedProduct.name}.`)
              }
            >
              Request Pricing
            </button>
          </div>
        </div>
      )}

      {/* 4. QUALITY ASSURANCE */}
      <section className="section services" id="quality">
        <div className="section-heading">
          <span className="section-label">OUR COMMITMENT</span>
          <h2>Quality Assurance</h2>
          <p>
            We aim to make quality and customer satisfaction
            important parts of every business relationship.
          </p>
        </div>
        <div className="service-grid">
          <div className="service-card">
            <h3>Quality-Focused Products</h3>
            <p>Focus on product specifications and buyer requirements.</p>
          </div>
          <div className="service-card">
            <h3>Product Information</h3>
            <p>Clear product details and specifications for enquiries.</p>
          </div>
          <div className="service-card">
            <h3>Customer Satisfaction</h3>
            <p>Professional communication and customer-focused service.</p>
          </div>
        </div>
      </section>

      {/* 5. IMPORT AND EXPORT SERVICES */}
      <section className="section services" id="services">
        <div className="section-heading">
          <span className="section-label">OUR SERVICES</span>
          <h2>Import & Export Solutions</h2>
        </div>
        <div className="service-grid">
          <div className="service-card">
            <h3>Import Services</h3>
            <p>Business enquiries for product sourcing and import requirements.</p>
          </div>
          <div className="service-card">
            <h3>Export Services</h3>
            <p>Connecting product suppliers and international buyers.</p>
          </div>
          <div className="service-card">
            <h3>Trade Enquiries</h3>
            <p>Discuss product details, quantities and destination requirements.</p>
          </div>
        </div>
      </section>

      {/* 6. GLOBAL TRADE */}
      <section className="global-trade" id="global">
        <span className="section-label">GLOBAL TRADE NETWORK</span>
        <h2>Quality Products For Global Markets</h2>
        <p>
          Connecting businesses across borders through our
          selected product categories, professional communication
          and international trade enquiries.
        </p>
        <div className="service-grid">
          <div className="service-card">
            <h3>Global Business</h3>
            <p>Connecting with buyers and suppliers across markets.</p>
          </div>
          <div className="service-card">
            <h3>Trade Enquiries</h3>
            <p>Discussing product requirements and business opportunities.</p>
          </div>
          <div className="service-card">
            <h3>Shipping Coordination</h3>
            <p>Discussing packaging and shipping requirements for orders.</p>
          </div>
        </div>
        <a href="#contact" className="primary-btn">Discuss Business</a>
      </section>

      {/* 7. WHY CHOOSE US */}
      <section className="section why-us">
        <div className="section-heading">
          <span className="section-label">WHY SHARANU</span>
          <h2>Why Choose Us</h2>
        </div>
        <div className="service-grid">
          <div className="why-card">
            <h3>Selected Product Range</h3>
            <p>Four focused product categories for different business requirements.</p>
          </div>
          <div className="why-card">
            <h3>Quality Focus</h3>
            <p>Focus on product specifications and buyer expectations.</p>
          </div>
          <div className="why-card">
            <h3>Customer Support</h3>
            <p>Direct communication for product and business enquiries.</p>
          </div>
        </div>
      </section>

      {/* 8. GALLERY */}
      <section className="section gallery" id="gallery">
        <div className="section-heading">
          <span className="section-label">OUR GALLERY</span>
          <h2>Products & Global Trade</h2>
        </div>
        <div className="gallery-grid">
          {products.map((item) => (
            <div className="gallery-item" key={item.id}>
              <img src={item.image} alt={item.name} loading="lazy" />
              <span>{item.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 9. CONTACT AND QUOTE */}
      <section className="section contact" id="contact">
        <span className="section-label">GET IN TOUCH</span>
        <h2>Request a Quote</h2>
        <p>
          Share your product requirements. Our team can respond
          to your business enquiry.
        </p>

        <form className="contact-form" onSubmit={handleEnquiry}>
          <input name="name" type="text" placeholder="Your Name" required />
          <input name="email" type="email" placeholder="Your Email" required />

          <select name="product" required defaultValue="">
            <option value="" disabled>Select Product</option>
            {products.map((product) => (
              <option key={product.id} value={product.name}>{product.name}</option>
            ))}
          </select>

          <textarea
            name="message"
            placeholder="Your requirement, quantity and destination..."
            rows="5"
            required
          />

          <button className="primary-btn" type="submit">
            Submit Enquiry on WhatsApp
          </button>
        </form>

        <div className="contact-details">
          <p><strong>Phone:</strong> +91 9686867552</p>
          <p>
            <strong>Email:</strong>{" "}
            <a
  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${email}`}
  target="_blank"
  rel="noreferrer"
>
  {email}
</a>
          </p>
          <p><strong>Business:</strong> Import & Export</p>
          <p><strong>Address:</strong> {address}</p>
        </div>

        <button
          className="whatsapp-btn"
          onClick={() =>
            sendWhatsApp("Hello Sharanu Import & Export. I would like to enquire about your products.")
          }
        >
          WhatsApp Enquiry
        </button>

        <a className="call-btn" href="tel:+919686867552">
          Call Now: +91 9686867552
        </a>
      </section>

      {/* 10. GOOGLE MAPS */}
      <section className="map-section">
        <div className="section-heading">
          <span className="section-label">FIND US</span>
          <h2>Our Business Location</h2>
        </div>
        <iframe
          title="Sharanu Import Export Location"
          src={`https://maps.google.com/maps?q=${encodeURIComponent(address)}&output=embed`}
          loading="lazy"
          allowFullScreen
        />
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
          target="_blank"
          rel="noreferrer"
        >
          Open Location in Google Maps →
        </a>
      </section>

      {/* 11. CUSTOMER RELATIONSHIPS */}
      <section className="section testimonials">
        <div className="section-heading">
          <span className="section-label">CUSTOMER RELATIONSHIPS</span>
          <h2>What Matters To Us</h2>
          <p>
            We aim to build long-term business relationships through
            quality, transparency and reliable communication.
          </p>
        </div>
        <div className="testimonial-card">
          <h3>Our Commitment</h3>
          <p>
            Every business enquiry matters. We focus on understanding
            customer requirements and providing clear product information.
          </p>
        </div>
        <p className="demo-note">
          Genuine customer testimonials can be added here after
          receiving permission to publish them.
        </p>
      </section>

      {/* 12. FAQ */}
      <section className="section faq" id="faq">
        <div className="section-heading">
          <span className="section-label">HELP & INFORMATION</span>
          <h2>Frequently Asked Questions</h2>
        </div>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div className="faq-item" key={faq.question}>
              <button onClick={() => setActiveFaq(activeFaq === index ? null : index)}>
                {faq.question}
                <span>{activeFaq === index ? "−" : "+"}</span>
              </button>
              {activeFaq === index && <p>{faq.answer}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* 13. ADMIN DASHBOARD */}
      <section className="section admin-section" id="admin">
        <div className="section-heading">
          <span className="section-label">WEBSITE MANAGEMENT</span>
          <h2>Admin Dashboard Preview</h2>
          <p>Frontend demonstration of product and enquiry management.</p>
          <button className="primary-btn" onClick={() => setAdminOpen(!adminOpen)}>
            {adminOpen ? "Close Dashboard" : "Open Admin Dashboard"}
          </button>
        </div>

        {adminOpen && (
          <div className="admin-panel">
            <div className="admin-stats">
              <div>
                <span>Total Products</span>
                <h3>{products.length}</h3>
              </div>
              <div>
                <span>Product Categories</span>
                <h3>{categories.length}</h3>
              </div>
              <div>
                <span>Enquiries This Session</span>
                <h3>{enquiries.length}</h3>
              </div>
            </div>

            <h3>Product List</h3>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id}>
                      <td>{product.name}</td>
                      <td>{product.category}</td>
                      <td>
                        <button onClick={() => setSelectedProduct(product)}>View</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3>Recent Enquiries</h3>
            {enquiries.length === 0 ? (
              <p>No enquiries submitted in this browser session yet.</p>
            ) : (
              enquiries.map((item, index) => (
                <div className="admin-enquiry" key={index}>
                  <strong>{item.name}</strong> — {item.product}
                  <p>{item.email}</p>
                  <p>{item.message}</p>
                </div>
              ))
            )}
          </div>
        )}
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <h2>SHARANU IMPORT & EXPORT</h2>
        <p>Quality Products For Global Markets.</p>
        <p>
          Email:
          <a
  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${email}`}
  target="_blank"
  rel="noreferrer"
>
  {email}
</a>
        </p>
        <p>© 2026 SHARANU IMPORT & EXPORT. All Rights Reserved.</p>
      </footer>

      {/* FLOATING WHATSAPP */}
      <a
        href={`https://wa.me/${phone}`}
        className="floating-whatsapp"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        WhatsApp
      </a>
    </>
  );
}

export default App;
