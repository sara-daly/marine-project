import React, { useEffect, useState } from "react";
import { getServiceByType } from "../../services/serviceService";
import { createOrder } from "../../services/orderService";
import { getUserID } from "../../utils/auth";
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
  background: #E9E3DF;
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

const Transportation = () => {
  const userID = getUserID();
  const [services, setServices] = useState([]);
  const [filteredServices, setFilteredServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState("");
  const [orderData, setOrderData] = useState({
    description: "",
  });

  useEffect(() => {
    fetchTransportationServices();
  }, []);

  useEffect(() => {
    if (selectedCompany === "") {
      setFilteredServices(services);
    } else {
      setFilteredServices(
        services.filter(
          (service) =>
            (service.companyID?.companyName || service.companyID?.fullName) === selectedCompany
        )
      );
    }
  }, [selectedCompany, services]);

  const fetchTransportationServices = async () => {
    try {
      setLoading(true);
      const data = await getServiceByType("transportation");
      setServices(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching transportation services:", err);
      setError("Failed to load transportation services");
    } finally {
      setLoading(false);
    }
  };

  const handleRequestClick = (service) => {
    if (!userID) {
      alert("Please login to request a service");
      return;
    }
    setSelectedService(service);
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

      const artisanID = selectedService.companyID?._id || selectedService.companyID;
      
      if (!artisanID) {
        console.error("Service data:", selectedService);
        alert("Service company information is missing. Please try again.");
        return;
      }

      const order = {
        buyerID: userID,
        artisanID: artisanID,
        description: orderData.description,
        serviceType: selectedService.serviceType,
      };

      console.log("Sending order:", order);
      await createOrder(order);
      alert("Order sent successfully!");
      setShowModal(false);
      setOrderData({ description: "" });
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
    services
      .map(s => s.companyID?.companyName || s.companyID?.fullName)
      .filter(Boolean)
  )];

  return (
    <>
      <WaveBackground>
        <div className="wave"></div>
        <div className="wave"></div>
      </WaveBackground>
      <Container className="my-5">
        <h1 className="text-center mb-5">Transportation Services</h1>
      
      {error && <div className="alert alert-danger text-center">{error}</div>}
      {loading && <div className="text-center">Loading services...</div>}
      
      {!loading && services.length === 0 && (
        <div className="text-center">
          <p>No transportation services available</p>
        </div>
      )}

      {!loading && services.length > 0 && (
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
        {filteredServices.length > 0 ? (
          filteredServices.map((s) => (
            <div key={s._id} className="product-card-wrapper">
              <div className="product-card">
                {/* صورة الخدمة */}
                <div className="card-image-container">
                  <img 
                    src={
                      s.serviceImages && s.serviceImages.length > 0 
                        ? `http://localhost:4000${s.serviceImages[0]}`
                        : "https://via.placeholder.com/300x200/6c757d/ffffff?text=No+Image"
                    }
                    alt={s.title || "Transportation Service"}
                    className="card-image"
                  />
                  <div className="card-price-badge">
                    ${s.price || "N/A"}
                  </div>
                </div>

                {/* محتوى الكارد */}
                <div className="card-content">
                  <h3 className="card-title">{s.title}</h3>
                  
                  <p style={{ fontSize: '0.85rem', color: '#667eea', marginBottom: '8px', fontWeight: '500' }}>
                    {s.companyID?.companyName || s.companyID?.fullName || "Company"}
                  </p>
                  
                  <p className="card-description">
                    {s.description?.length > 80 
                      ? `${s.description.substring(0, 80)}...` 
                      : s.description || "No description available"
                    }
                  </p>

                  <div className="card-actions">
                    <button 
                      className="contact-btn"
                      onClick={() => handleRequestClick(s)}
                      disabled={!s.companyID?._id}
                    >
                      {s.companyID?._id ? (
                        <>
                          <i className="bi bi-send me-2"></i>
                          Request Service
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
              {selectedCompany ? `No services from ${selectedCompany}` : "No transportation services available"}
            </Alert>
          </div>
        )}
      </div>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Request Service from {selectedService?.companyID?.companyName}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Service</Form.Label>
              <Form.Control type="text" value={selectedService?.title || ""} disabled />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Price</Form.Label>
              <Form.Control type="text" value={`$${selectedService?.price || ""}`} disabled />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Your Request Details</Form.Label>
              <Form.Control 
                as="textarea" 
                rows={3}
                name="description"
                placeholder="Enter your service request details..."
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
    </>
  );
};

export default Transportation;