import React, { useState, useEffect } from "react";
import { getPendingOrdersForArtisan, acceptOrderByArtisan, rejectOrderByArtisan } from "../../services/orderService";
import { getUserDetails } from "../../services/authService";
import { getUserID } from "../../utils/auth";
import { Container, Table, Button, Badge, Alert, Card, Row, Col } from "react-bootstrap";
import "./AddProduct.css";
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

const CompanyProfile = () => {
  const userID = getUserID();
  const [orders, setOrders] = useState([]);
  const [companyInfo, setCompanyInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    if (userID) {
      fetchCompanyInfo();
      fetchOrders();
    }
  }, [userID]);

  const fetchCompanyInfo = async () => {
    try {
      const data = await getUserDetails(userID);
      setCompanyInfo(data);
    } catch (err) {
      console.error("Error fetching company info:", err);
    }
  };

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const data = await getPendingOrdersForArtisan(userID);
      setOrders(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching orders:", err);
      setError("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = async (orderID) => {
    try {
      await acceptOrderByArtisan(orderID);
      setMessage("Order accepted successfully!");
      fetchOrders();
    } catch (err) {
      console.error("Error accepting order:", err);
      setError("Failed to accept order");
    }
  };

  const handleReject = async (orderID) => {
    try {
      await rejectOrderByArtisan(orderID);
      setMessage("Order rejected successfully!");
      fetchOrders();
    } catch (err) {
      console.error("Error rejecting order:", err);
      setError("Failed to reject order");
    }
  };

  const getStatusBadge = (status) => {
    const variants = {
      pending: "warning",
      accepted: "success",
      rejected: "danger",
      completed: "info",
    };
    return <Badge bg={variants[status] || "secondary"}>{status}</Badge>;
  };

  if (!userID) {
    return (
      <>
        <WaveBackground>
          <div className="wave"></div>
          <div className="wave"></div>
        </WaveBackground>
        <Container className="my-5">
          <Alert variant="danger">Please login to view your orders</Alert>
        </Container>
      </>
    );
  }

  return (
    <>
      <WaveBackground>
        <div className="wave"></div>
        <div className="wave"></div>
      </WaveBackground>
      <Container className="my-5">
      <h1 className="text-center mb-5">My Orders & Profile</h1>

      {companyInfo && (
        <Row className="mb-5">
          <Col md={8} className="mx-auto">
            <Card className="shadow-sm">
              <Card.Header className="bg-primary text-white">
                <h4 className="mb-0">Company Information</h4>
              </Card.Header>
              <Card.Body>
                <Row className="mb-3">
                  <Col md={6}>
                    <p><strong>Company Name:</strong></p>
                    <p className="text-muted">{companyInfo.companyName || companyInfo.fullName}</p>
                  </Col>
                  <Col md={6}>
                    <p><strong>Full Name:</strong></p>
                    <p className="text-muted">{companyInfo.fullName}</p>
                  </Col>
                </Row>
                <Row className="mb-3">
                  <Col md={6}>
                    <p><strong>Email:</strong></p>
                    <p className="text-muted">{companyInfo.userEmail}</p>
                  </Col>
                  <Col md={6}>
                    <p><strong>Phone Number:</strong></p>
                    <p className="text-muted">{companyInfo.phoneNumber}</p>
                  </Col>
                </Row>
                <Row>
                  <Col md={12}>
                    <p><strong>Status:</strong></p>
                    <Badge bg={companyInfo.isVerified ? "success" : "warning"}>
                      {companyInfo.isVerified ? "Verified" : "Pending Verification"}
                    </Badge>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}

      {error && <Alert variant="danger">{error}</Alert>}
      {message && <Alert variant="success">{message}</Alert>}
      {loading && <div className="text-center">Loading orders...</div>}

      {!loading && orders.length === 0 && (
        <Alert variant="info">No orders yet</Alert>
      )}

      {!loading && orders.length > 0 && (
        <div className="table-responsive">
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>Buyer Name</th>
                <th>Description</th>
                <th>Service Type</th>
                <th>Quantity</th>
                <th>Status</th>
                <th>Created At</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td>
                    {order.buyerID?.fullName || "Unknown Buyer"}
                  </td>
                  <td>{order.description}</td>
                  <td>{order.serviceType}</td>
                  <td>{order.quantity}</td>
                  <td>{getStatusBadge(order.status)}</td>
                  <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td>
                    {order.status === "pending" && (
                      <>
                        <Button
                          variant="success"
                          size="sm"
                          onClick={() => handleAccept(order._id)}
                          className="me-2"
                        >
                          Accept
                        </Button>
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => handleReject(order._id)}
                        >
                          Reject
                        </Button>
                      </>
                    )}
                    {order.status === "accepted" && (
                      <span className="text-muted">Waiting for completion</span>
                    )}
                    {order.status === "rejected" && (
                      <span className="text-muted">Order rejected</span>
                    )}
                    {order.status === "completed" && (
                      <span className="text-muted">Order completed</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      )}
      </Container>
    </>
  );
};

export default CompanyProfile;
