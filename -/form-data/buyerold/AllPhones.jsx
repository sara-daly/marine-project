// AllPhones.js
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";
import "./PhoneDisplay.css";

const AllPhones = () => {
  const [phones, setPhones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedPhone, setSelectedPhone] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const navigate = useNavigate();


  const goToAddPhonesPage = ()=>{
    navigate("/add-phone");
  }
  // Fetch phones on component mount
  useEffect(() => {
    fetchPhones();
  }, []);

  const fetchPhones = async () => {
    try {
      setLoading(true);
      const response = await API.get("/phone");
      if (response.data.success) {
        setPhones(response.data.phones || response.data.phones || []);
      }
    } catch (err) {
      setError("Failed to fetch phones");
      console.error("Error fetching phones:", err);
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) => {
    if (!price) return "Price not specified";
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  const handleViewDetails = (phone) => {
    setSelectedPhone(phone);
    setShowDetailModal(true);
  };

  const handleAddNewPhone = () => {
    navigate("/");
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading phones...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <h2>Error</h2>
        <p>{error}</p>
        <p onClick={fetchPhones} className="btn btn-primary">
          Retry
        </p>
      </div>
    );
  }

  return (
    <div className="phones-display-container">
          <p onClick={goToAddPhonesPage}>
             Add Phones
          </p>
      <div className="phones-header">
        <h1>Phone Collection</h1>
        <div className="header-actions">
          <p  onClick={handleAddNewPhone}>
            Add New Phone
          </p>
          <p className="btn btn-secondary" onClick={fetchPhones}>
            Refresh
          </p>
        </div>
      </div>

      {phones.length === 0 ? (
        <div className="no-phones">
          <h2>No phones available yet</h2>
          <p>Be the first to add a phone to our collection!</p>
          <p className="btn btn-primary" onClick={handleAddNewPhone}>
            Add First Phone
          </p>
        </div>
      ) : (
        <>
          <div className="phones-summary">
            <p>Showing {phones.length} phone{phones.length !== 1 ? 's' : ''}</p>
          </div>

          <div className="phones-grid">
            {phones.map((phone) => (
              <div key={phone._id} className="phone-card">
                {phone.phoneImages && phone.phoneImages.length > 0 && (
                  <img 
                    src={`http://localhost:4000${phone.phoneImages[0]}`} 
                    alt={phone.mobileModel}
                    className="phone-image"
                  />
                )}
                <div className="phone-info">
                  <h3 className="phone-model">{phone.mobileModel}</h3>
                  <p className="phone-manufacturer">
                    <strong>Brand:</strong> {phone.manufacturer || "Not specified"}
                  </p>
                  <p className="phone-price">{formatPrice(phone.price)}</p>
                  <p 
                    className="btn btn-details"
                    onClick={() => handleViewDetails(phone)}
                  >
                    View Details
                  </p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Phone Details Modal */}
      {showDetailModal && selectedPhone && (
        <div className="modal-overlay">
          <div className="modal-content details-modal">
            <p className="close-btn" onClick={() => setShowDetailModal(false)}>✖</p>
            <h2>{selectedPhone.mobileModel}</h2>
            
            <div className="phone-details">
              <div className="details-images">
                {selectedPhone.phoneImages && selectedPhone.phoneImages.map((image, index) => (
                  <img 
                    key={index}
                    src={`http://localhost:4000${image}`}
                    alt={`${selectedPhone.mobileModel} - ${index + 1}`}
                    className="detail-image"
                  />
                ))}
              </div>
              
              <div className="details-info">
                <div className="detail-item">
                  <strong>Manufacturer:</strong>
                  <span>{selectedPhone.manufacturer || "Not specified"}</span>
                </div>
                <div className="detail-item">
                  <strong>Price:</strong>
                  <span>{formatPrice(selectedPhone.price)}</span>
                </div>
                <div className="detail-item">
                  <strong>Camera:</strong>
                  <span>{selectedPhone.cameraPixels || "Not specified"}</span>
                </div>
                <div className="detail-item">
                  <strong>Added:</strong>
                  <span>
                    {selectedPhone.createdAt 
                      ? new Date(selectedPhone.createdAt).toLocaleDateString()
                      : "Recently"
                    }
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllPhones;