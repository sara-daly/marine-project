import React, { useState, useEffect } from 'react';
import { getAvailableCompanies } from '../../services/authService';
import { getUserID } from '../../utils/auth';
import { Card, Container, Row, Col, Alert, Carousel } from 'react-bootstrap';
import '../company/AddProduct.css';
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

const AllCompanies = () => {
  const userID = getUserID();
  const [availableCompanies, setAvailableCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (userID) {
      fetchAvailableCompanies();
    } else {
      setError("Please login to view available companies");
      setLoading(false);
    }
  }, [userID]);

  const fetchAvailableCompanies = async () => {
    try {
      setLoading(true);
      const data = await getAvailableCompanies(userID);
      setAvailableCompanies(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching available companies:", err);
      setError("Failed to load companies");
    } finally {
      setLoading(false);
    }
  };

  if (!userID) {
    return (
      <Container className="my-5">
        <Alert variant="danger" className="text-center">
          Please login to view available companies
        </Alert>
      </Container>
    );
  }

  return (
    <Container className="my-5">
      <WaveBackground>
        <div className="wave"></div>
        <div className="wave"></div>
      </WaveBackground>
      <h1 style={{ textAlign: 'center', marginBottom: '30px', color: '#465C88' }}>
        🏢 Available    
      </h1>

      {error && <Alert variant="danger" className="text-center">{error}</Alert>}

      {loading ? (
        <div style={{ textAlign: 'center', color: '#999', padding: '40px' }}>
          <p>Loading companies...</p>
        </div>
      ) : availableCompanies.length === 0 ? (
        <Alert variant="info" className="text-center">
          No available companies. You have connections with all verified companies! ✓
        </Alert>
      ) : (
        <Row>
          {availableCompanies.map((company) => (
            <Col md={4} key={company._id} className="mb-4">
              <Card className="h-100 shadow" style={{ transition: 'transform 0.3s ease' }}>
                {company.verificationImages && company.verificationImages.length > 0 && (
                  <Carousel style={{ maxHeight: '250px', overflow: 'hidden' }}>
                    {company.verificationImages.map((image, index) => (
                      <Carousel.Item key={index}>
                        <img
                          width="100%"
                          height="250"
                          src={`http://localhost:4000${image}`}
                          alt={`Verification ${index + 1}`}
                          style={{ objectFit: 'cover' }}
                        />
                      </Carousel.Item>
                    ))}
                  </Carousel>
                )}
                <Card.Body>
                  <Card.Title style={{ color: '#465C88', marginBottom: '15px' }}>
                    {company.companyName || company.fullName}
                  </Card.Title>
                  <Card.Text style={{ marginBottom: '10px' }}>
                    <strong>Contact Person:</strong>
                    <br />
                    <span style={{ color: '#666' }}>{company.fullName}</span>
                  </Card.Text>
                  <Card.Text style={{ marginBottom: '10px' }}>
                    <strong>Email:</strong>
                    <br />
                    <span style={{ color: '#666' }}>{company.userEmail}</span>
                  </Card.Text>
                  <Card.Text>
                    <strong>Phone:</strong>
                    <br />
                    <span style={{ color: '#666' }}>{company.phoneNumber}</span>
                  </Card.Text>
                </Card.Body>
                <Card.Footer style={{ backgroundColor: '#FF7A30' }}>
                  <span style={{ color: 'white', fontWeight: 'bold', display: 'flex', alignItems: 'center' }}>
                    ☎️ {company.phoneNumber}
                  </span>
                </Card.Footer>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};

export default AllCompanies;
