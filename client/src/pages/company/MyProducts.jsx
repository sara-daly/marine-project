import React, { useState, useEffect } from "react";
import { createProduct, getProducts, deleteProduct } from "../../services/productService";
import {getUserID} from "../../utils/auth"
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


const MyProducts = () => {
    const userID = getUserID();
    const [products, setProducts] = useState([]);
    const [formData, setFormData] = useState({
    companyID: userID,
    title: "",
    description: "",
    price: "",
    images: [],
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load products on mount
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const data = await getProducts(userID);
      setProducts(data);
    } catch (err) {
      console.error("Error fetching products:", err);
      setError("Failed to load products");
    }
  };

  // Handle form field changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle file input
  const handleFileChange = (e) => {
    setFormData((prev) => ({ ...prev, images: e.target.files }));
  };

  // Submit new product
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
      for (let i = 0; i < formData.images.length; i++) {
        fd.append("images", formData.images[i]);
      }

      await createProduct(fd);
      setFormData({ companyID: userID , title: "", description: "", price: "", images: [] });
      fetchProducts();
    } catch (err) {
      console.error("Error creating product:", err);
      setError("Failed to create product");
    } finally {
      setLoading(false);
    }
  };

  // Delete product
  const handleDelete = async (id) => {
    try {
      await deleteProduct(id);
      fetchProducts();
    } catch (err) {
      console.error("Error deleting product:", err);
      setError("Failed to delete product");
    }
  };

  return (
    <StyledWrapper>
    <div className="add-products-page page">
      <h2>Add Product</h2>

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
        <input
          type="file"
          name="images"
          multiple
          onChange={handleFileChange}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "Adding..." : "Add Product"}
        </button>
      </form>

      {error && <p className="error">{error}</p>}

      <h2 style={{ textAlign: 'center', marginTop: '40px', marginBottom: '30px', color: '#465C88' }}>Products List</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px', marginBottom: '40px' }}>
        {products.length === 0 ? (
          <p>No products available</p>
        ) : (
          products.map((p) => (
            <div key={p._id} className="product-card-wrapper">
              <div className="product-card">
                {/* صورة المنتج */}
                <div className="card-image-container">
                  <img 
                    src={
                      p.productImages && p.productImages.length > 0 
                        ? `http://localhost:4000${p.productImages[0]}`
                        : "https://via.placeholder.com/300x200/6c757d/ffffff?text=No+Image"
                    }
                    alt={p.title}
                    className="card-image"
                  />
                  <div className="card-price-badge">
                    ${p.price || "N/A"}
                  </div>
                </div>

                {/* محتوى الكارد */}
                <div className="card-content">
                  <h3 className="card-title">{p.title}</h3>
                  
                  <p className="card-description">
                    {p.description?.length > 80 
                      ? `${p.description.substring(0, 80)}...` 
                      : p.description || "No description available"
                    }
                  </p>

                  <div className="card-actions">
                    <button 
                      className="contact-btn"
                      onClick={() => handleDelete(p._id)}
                      style={{ 
                        background: 'linear-gradient(135deg, #dc3545 0%, #c82333 100%)',
                        cursor: 'pointer'
                      }}
                    >
                      <i className="bi bi-trash me-2"></i>
                      Delete Product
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

export default MyProducts;