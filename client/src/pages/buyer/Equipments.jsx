import React, { useState, useEffect } from 'react';
import { getAllProducts } from '../../services/productService';
import { createOrder } from '../../services/orderService';
import { getUserID } from '../../utils/auth';
import { Container, Row, Col, Button, Modal, Form, Alert } from 'react-bootstrap';
import '../company/AddProduct.css';
import '../../style/card.css';
import styled from "styled-components";

const WaveBackground = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: #E9E3DF; /* اللون الأساسي للخلفية */
  overflow: hidden;
  z-index: -1;

  .wave {
    position: absolute;
    width: 200%;
    height: 100%;
    background: radial-gradient(circle at 50% 50%, #E9E3DF 20%, #465C88 80%);
    animation: moveWave 8s linear infinite;
    opacity: 0.6;
  }

  .wave:nth-child(2) {
    animation-delay: -4s;
    opacity: 0.4;
  }

  @keyframes moveWave {
    from {
      transform: translateX(0);
    }
    to {
      transform: translateX(-50%);
    }
  }
`;

const Equipments = () => {
  const userID = getUserID();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState("");
  const [orderData, setOrderData] = useState({
    description: "",
    quantity: 1,
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    if (selectedCompany === "") {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(
        products.filter(
          (product) =>
            (product.companyID?.companyName || product.companyID?.fullName) === selectedCompany
        )
      );
    }
  }, [selectedCompany, products]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await getAllProducts();
      setProducts(data);
    } catch (err) {
      console.error("Error fetching products:", err);
      setError("Failed to load equipment");
    } finally {
      setLoading(false);
    }
  };

  const handleRequestClick = (product) => {
    if (!userID) {
      alert("Please login to request a product");
      return;
    }
    setSelectedProduct(product);
    setShowModal(true);
  };

  const handleOrderChange = (e) => {
    const { name, value } = e.target;
    setOrderData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmitOrder = async () => {
    try {
      if (!userID) {
        alert("Please login to submit an order");
        return;
      }
      if (!orderData.description.trim()) {
        alert("Please enter a description");
        return;
      }

      const artisanID = selectedProduct.companyID?._id || selectedProduct.companyID;
      
      if (!artisanID) {
        console.error("Product data:", selectedProduct);
        alert("Product company information is missing. Please try again.");
        return;
      }

      const order = {
        buyerID: userID,
        artisanID: artisanID,
        description: orderData.description,
        quantity: orderData.quantity,
        serviceType: "product",
      };

      console.log("Sending order:", order);
      await createOrder(order);
      alert("Order sent successfully!");
      setShowModal(false);
      setOrderData({ description: "", quantity: 1 });
    } catch (err) {
      console.error("Error creating order:", err);
      if (err.response?.data?.error) {
        alert("Failed to send order: " + err.response.data.error);
      } else {
        alert("Failed to send order");
      }
    }
  };

  const uniqueCompanies = [...new Set(
    products
      .map(p => p.companyID?.companyName || p.companyID?.fullName)
      .filter(Boolean)
  )];

  return (
    <Container className="my-5">
      <WaveBackground>
        <div className="wave"></div>
        <div className="wave"></div>
      </WaveBackground>
      <h1 className="text-center mb-5">Available Equipment</h1>
      
      {error && <div className="alert alert-danger text-center">{error}</div>}
      {loading && <div className="text-center">Loading equipment...</div>}
      
      {!loading && products.length === 0 && (
        <div className="text-center">
          <p>No equipment available</p>
        </div>
      )}

      {!loading && products.length > 0 && (
        <div className="mb-4">
          <Form.Group>
            <Form.Label><strong>Filter by Company:</strong></Form.Label>
            <Form.Select 
              value={selectedCompany} 
              onChange={(e) => setSelectedCompany(e.target.value)}
            >
              <option value="">All Companies</option>
              {uniqueCompanies.map((company) => (
                <option key={company} value={company}>
                  {company}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        </div>
      )}
      
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px' }}>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div key={product._id} className="product-card-wrapper">
              <div className="product-card">
                {/* صورة المنتج */}
                <div className="card-image-container">
                  <img 
                    src={
                      product.productImages && product.productImages.length > 0 
                        ? `http://localhost:4000${product.productImages[0]}`
                        : "https://via.placeholder.com/300x200/6c757d/ffffff?text=No+Image"
                    }
                    alt={product.title}
                    className="card-image"
                  />
                  <div className="card-price-badge">
                    ${product.price || "N/A"}
                  </div>
                </div>

                {/* محتوى الكارد */}
                <div className="card-content">
                  <h3 className="card-title">{product.title}</h3>
                  
                  <p style={{ fontSize: '0.85rem', color: '#667eea', marginBottom: '8px', fontWeight: '500' }}>
                    {product.companyID?.companyName || product.companyID?.fullName || "Company"}
                  </p>
                  
                  <p className="card-description">
                    {product.description?.length > 80 
                      ? `${product.description.substring(0, 80)}...` 
                      : product.description || "No description available"
                    }
                  </p>

                  <div className="card-actions">
                    <button 
                      className="contact-btn"
                      onClick={() => handleRequestClick(product)}
                      disabled={!product.companyID?._id}
                    >
                      {product.companyID?._id ? (
                        <>
                          <i className="bi bi-send me-2"></i>
                          Request Equipment
                        </>
                      ) : "Company Info Missing"}
                    </button>
                  </div>
                </div>

                {/* تأثيرات glow */}
                <div className="card-glow"></div>
                <div className="card-shine"></div>
              </div>
            </div>
          ))
        ) : (
          <div style={{ width: '100%', textAlign: 'center', padding: '40px' }}>
            <Alert variant="info" className="text-center">
              {selectedCompany ? `No equipment from ${selectedCompany}` : "No equipment available"}
            </Alert>
          </div>
        )}
      </div>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Request Product from {selectedProduct?.companyID?.companyName}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Product Name</Form.Label>
              <Form.Control type="text" value={selectedProduct?.title || ""} disabled />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Quantity</Form.Label>
              <Form.Control 
                type="number" 
                name="quantity"
                min="1"
                value={orderData.quantity}
                onChange={handleOrderChange}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Details / Special Requests</Form.Label>
              <Form.Control 
                as="textarea" 
                rows={3}
                name="description"
                placeholder="Enter your request details..."
                value={orderData.description}
                onChange={handleOrderChange}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubmitOrder}>
            Send Request
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default Equipments;