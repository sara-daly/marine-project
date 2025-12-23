import React, { useState, useEffect, useRef } from "react";
import { createPost, getPosts, deletePost } from "../../services/postService";
import { getUserID } from "../../utils/auth";
import { Modal, Carousel, Button } from "react-bootstrap";
import '../company/AddProduct.css';
import sea from "../../assets/imgs/sea.jpg";
import styled from 'styled-components';

const ModalStyle = styled(Modal.Header)`
  background: linear-gradient(135deg, #465C88 0%, #2d3e5f 100%);
  border: none;
  color: white;

  .btn-close {
    filter: brightness(0) invert(1);
  }
`;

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

const AddPosts = () => {
  const userID = getUserID();
  const [posts, setPosts] = useState([]);
  const [formData, setFormData] = useState({
    companyID: userID,
    title: "",
    description: "",
    images: [],
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);

  const fileInputRef = useRef(null);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const data = await getPosts();
      setPosts(data);
    } catch (err) {
      console.error("Error fetching posts:", err);
      setError("Failed to load posts");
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
      for (let i = 0; i < formData.images.length; i++) {
        fd.append("images", formData.images[i]);
      }

      await createPost(fd);

      setFormData({
        companyID: userID,
        title: "",
        description: "",
        images: [],
      });
      if (fileInputRef.current) fileInputRef.current.value = "";

      fetchPosts();
    } catch (err) {
      console.error("Error creating post:", err);
      setError("Failed to create post");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deletePost(id);
      fetchPosts();
    } catch (err) {
      console.error("Error deleting post:", err);
      setError("Failed to delete post");
    }
  };

  const handleViewDetails = (post) => {
    setSelectedPost(post);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedPost(null);
  };

  return (
    <StyledWrapper>
    <div className="add-products-page page">
      <h2>Add Post</h2>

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
          type="file"
          name="images"
          multiple
          onChange={handleFileChange}
          ref={fileInputRef}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "Adding..." : "Add Post"}
        </button>
      </form>

      {error && <p className="error">{error}</p>}

      <h2>Posts List</h2>
      <div className="products-list">
        {posts.length === 0 ? (
          <p>No posts available</p>
        ) : (
          posts.map((p) => (
            <div key={p._id} className="product-card">
              <h3>{p.title}</h3>
              <p style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {p.description}
              </p>
              {p.postImages?.length > 0 && (
                <img
                  src={`http://localhost:4000${p.postImages[0]}`}
                  alt={p.title}
                  className="product-image"
                  style={{ height: '200px', objectFit: 'cover' }}
                />
              )}
              <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                <button 
                  onClick={() => handleViewDetails(p)}
                  style={{ flex: 1, backgroundColor: '#465C88', color: 'white', border: 'none', padding: '8px', borderRadius: '4px', cursor: 'pointer' }}
                >
                  View Details
                </button>
                <button 
                  onClick={() => handleDelete(p._id)}
                  style={{ flex: 1, backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '8px', borderRadius: '4px', cursor: 'pointer' }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {selectedPost && (
        <Modal show={showModal} onHide={handleCloseModal} size="lg" centered>
          <ModalStyle>
            <Modal.Title style={{ color: 'white', fontWeight: 'bold' }}>
              📄 {selectedPost.title}
            </Modal.Title>
            <button 
              type="button" 
              className="btn-close btn-close-white" 
              onClick={handleCloseModal}
            />
          </ModalStyle>
          
          <Modal.Body style={{ padding: '25px' }}>
            {selectedPost.postImages && selectedPost.postImages.length > 0 && (
              <div style={{ marginBottom: '20px' }}>
                <Carousel style={{ borderRadius: '8px', overflow: 'hidden' }}>
                  {selectedPost.postImages.map((img, index) => (
                    <Carousel.Item key={index}>
                      <img
                        src={`http://localhost:4000${img}`}
                        alt={`${selectedPost.title} ${index + 1}`}
                        style={{ 
                          width: '100%', 
                          height: '400px', 
                          objectFit: 'cover',
                          borderRadius: '8px'
                        }}
                      />
                    </Carousel.Item>
                  ))}
                </Carousel>
              </div>
            )}
            
            <div style={{ marginBottom: '15px' }}>
              <h5 style={{ color: '#465C88', fontWeight: 'bold', marginBottom: '10px' }}>
                📝 Description
              </h5>
              <p style={{ lineHeight: '1.6', color: '#555', whiteSpace: 'pre-wrap' }}>
                {selectedPost.description}
              </p>
            </div>

            {selectedPost.postImages && selectedPost.postImages.length > 0 && (
              <div>
                <h5 style={{ color: '#465C88', fontWeight: 'bold', marginBottom: '10px' }}>
                  🖼️ Images ({selectedPost.postImages.length})
                </h5>
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', 
                  gap: '10px' 
                }}>
                  {selectedPost.postImages.map((img, index) => (
                    <img
                      key={index}
                      src={`http://localhost:4000${img}`}
                      alt={`Thumbnail ${index + 1}`}
                      style={{ 
                        width: '100%', 
                        height: '100px', 
                        objectFit: 'cover',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        border: '2px solid #ddd'
                      }}
                    />
                  ))}
                </div>
              </div>
            )}
          </Modal.Body>

          <Modal.Footer style={{ borderTop: '1px solid #ddd', padding: '15px' }}>
            <Button variant="secondary" onClick={handleCloseModal} style={{ borderRadius: '4px' }}>
              Close
            </Button>
            <Button 
              variant="danger" 
              onClick={() => {
                handleDelete(selectedPost._id);
                handleCloseModal();
              }}
              style={{ borderRadius: '4px' }}
            >
              Delete Post
            </Button>
          </Modal.Footer>
        </Modal>
      )}
    </div>
    </StyledWrapper>
  );
};

export default AddPosts;