import React, { useState, useEffect, useRef } from "react";
import { createService, getService, deleteService } from "../../services/serviceService";
import { getUserID } from "../../utils/auth";
import './AddProduct.css';
import '../../style/card.css';
import sea from "../../assets/imgs/sea.jpg";
import styled from 'styled-components';


const StyledWrapper = styled.div`

  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 90vh;
  padding: 20px;

  background: 
    linear-gradient(rgba(12, 21, 39, 0.6), rgba(1, 6, 15, 0.6)), 
    url(${sea});
  background-size: cover;
  background-position: center;


`;


const MyServices = () => {
  const userID = getUserID();
  const [services, setServices] = useState([]);
  const [formData, setFormData] = useState({
    companyID: userID,
    title: "",
    description: "",
    price: "",
    serviceType: "",
    images: [],
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fileInputRef = useRef(null);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const data = await getService(userID);
      console.log(data);
     setServices(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching services:", err);
      setError("Failed to load services");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setFormData((prev) => ({ ...prev, images: e.target.files }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const fd = new FormData();
      fd.append("companyID", formData.companyID);
      fd.append("title", formData.title);
      fd.append("description", formData.description);
      fd.append("price", formData.price);
      fd.append("serviceType", formData.serviceType);
      for (let i = 0; i < formData.images.length; i++) {
        fd.append("images", formData.images[i]);
      }

      await createService(fd);

      setFormData({
        companyID: userID,
        title: "",
        description: "",
        price: "",
        serviceType: "",
        images: [],
      });
      if (fileInputRef.current) fileInputRef.current.value = "";

      fetchServices();
    } catch (err) {
      console.error("Error creating service:", err);
      setError("Failed to create service");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteService(id);
      fetchServices();
    } catch (err) {
      console.error("Error deleting service:", err);
      setError("Failed to delete service");
    }
  };

  return (
    <StyledWrapper>
    <div className="add-products-page page">
      <h2>Add Service</h2>

      <form onSubmit={handleSubmit} className="product-form">
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={formData.title}
          onChange={handleChange}
          required
        />
        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          required
        />

        <select
          name="serviceType"
          value={formData.serviceType}
          onChange={handleChange}
          required
        >
          <option value="">Select Service Type</option>
          <option value="transportation">Transportation</option>
          <option value="maintenance">Maintenance</option>
        </select>

        <input
          type="file"
          name="images"
          multiple
          onChange={handleFileChange}
          ref={fileInputRef}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "Adding..." : "Add Service"}
        </button>
      </form>

      {error && <p className="error">{error}</p>}

      <h2 style={{ textAlign: 'center', marginTop: '40px', marginBottom: '30px', color: '#465C88' }}>Services List</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px', marginBottom: '40px' }}>
        {services.length === 0 ? (
          <p>No services available</p>
        ) : (
          services.map((s) => (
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
                    alt={s.title}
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
                    Type: <strong style={{ textTransform: 'capitalize' }}>{s.serviceType}</strong>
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
                      onClick={() => handleDelete(s._id)}
                      style={{ 
                        background: 'linear-gradient(135deg, #dc3545 0%, #c82333 100%)',
                        cursor: 'pointer'
                      }}
                    >
                      <i className="bi bi-trash me-2"></i>
                      Delete Service
                    </button>
                  </div>
                </div>

                {/* تأثيرات glow */}
                <div className="card-glow"></div>
                <div className="card-shine"></div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
    </StyledWrapper>
  );
};

export default MyServices;