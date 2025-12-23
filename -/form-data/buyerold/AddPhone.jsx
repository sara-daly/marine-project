import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";
import "../../App.css";
import API from "../../services/api";

const AddPhone = () => {
  const navigate = useNavigate();
  
  // Form states
  const [mobileModel, setMobileModel] = useState("");
  const [manufacturer, setManufacturer] = useState("");
  const [price, setPrice] = useState("");
  const [cameraPixels, setCameraPixels] = useState("");
  const [images, setImages] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Modal state
  const [showAddModal, setShowAddModal] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const sendPhone = async (phoneData) => {
    try {
      const response = await API.post("/phone", phoneData);
      return response.data;
    } catch (error) {
      console.log(error.message);
    }
  };

  const handleSubmitPhone = async (e) => {
    e.preventDefault();
    
    if (!mobileModel) {
      alert("Mobile model is required!");
      return;
    }
    
    if (images.length === 0) {
      alert("At least one image is required!");
      return;
    }

    const formData = new FormData();
    formData.append("mobileModel", mobileModel);
    formData.append("manufacturer", manufacturer);
    formData.append("price", price);
    formData.append("cameraPixels", cameraPixels);
    
    // Append all selected images
    images.forEach((image) => {
      formData.append("images", image);
    });

    setIsSubmitting(true);
    
    try {
      const res = await sendPhone(formData);
      console.log("Phone added successfully:", res);
      
      // Reset form
      setMobileModel("");
      setManufacturer("");
      setPrice("");
      setCameraPixels("");
      setImages([]);
      setShowAddModal(false);
      
      // Show success message
      setSuccessMessage("Phone added successfully!");
      
      // Clear success message after 3 seconds
      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);
      
    } catch (err) {
      console.error(err);
      alert("Error submitting phone: " + (err.response?.data?.error || err.message));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setImages(files);
  };

  // Navigate to phones display page
  const goToPhonesPage = () => {
    navigate("/all-phones");
  };

  return (
    <div className="home-container">
      {/* Hero Section */}
      <div className="hero-section">
        <h1 className="hero-title">Welcome to Phone Store</h1>
        <p className="hero-subtitle">Add new phones to our collection or browse existing ones</p>
        
        <div className="hero-buttons">
          <p className="btn btn-primary" onClick={() => setShowAddModal(true)}>
            Add New Phone
          </p>
          
          <p className="btn btn-secondary" onClick={goToPhonesPage}>
            Browse All Phones
          </p>
        </div>
        
        {successMessage && (
          <div className="success-message">
            ✓ {successMessage}
          </div>
        )}
      </div>

      {/* Features Section */}
      <div className="features-section">
        <h2 className="section-title">How It Works</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📱</div>
            <h3>Add Phones</h3>
            <p>Submit details and images of mobile phones to our database</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">👁️</div>
            <h3>Browse Collection</h3>
            <p>View all phones in our catalog with detailed specifications</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">🔍</div>
            <h3>Easy Management</h3>
            <p>Simple interface to manage your phone listings</p>
          </div>
        </div>
      </div>

      {/* Add Phone Modal */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <p className="close-btn" onClick={() => setShowAddModal(false)}>✖</p>
            <h2>Add New Phone</h2>
            <form onSubmit={handleSubmitPhone}>
              <div className="form-group">
                <label>Mobile Model *</label>
                <input
                  type="text"
                  value={mobileModel}
                  onChange={(e) => setMobileModel(e.target.value)}
                  placeholder="e.g., iPhone 15 Pro"
                  required
                  disabled={isSubmitting}
                />
              </div>
              
              <div className="form-group">
                <label>Manufacturer</label>
                <input
                  type="text"
                  value={manufacturer}
                  onChange={(e) => setManufacturer(e.target.value)}
                  placeholder="e.g., Apple"
                  disabled={isSubmitting}
                />
              </div>
              
              <div className="form-group">
                <label>Price ($)</label>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="e.g., 999"
                  disabled={isSubmitting}
                />
              </div>
              
              <div className="form-group">
                <label>Camera (Megapixels)</label>
                <input
                  type="text"
                  value={cameraPixels}
                  onChange={(e) => setCameraPixels(e.target.value)}
                  placeholder="e.g., 48MP"
                  disabled={isSubmitting}
                />
              </div>
              
              <div className="form-group">
                <label>Images * (Max 10)</label>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageChange}
                  required
                  disabled={isSubmitting}
                />
                {images.length > 0 && (
                  <p className="file-info">{images.length} file(s) selected</p>
                )}
              </div>
              
              <div className="modal-actions">
                <p 
                  type="p" 
                  className="btn btn-cancel" 
                  onClick={() => setShowAddModal(false)}
                  disabled={isSubmitting}
                >
                  Cancel
                </p>
                <button 
                  type="submit" 
                  className="btn btn-submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Adding..." : "Add Phone"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default AddPhone;