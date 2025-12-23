// import React from 'react'
// import { Link } from 'react-router-dom';

// const Home = () => {
//   return (<>
//   <Link to="/register">register</Link>
//     <div>Home</div>
//   </>
//   )
// },

// export default Home;
import { useState, useEffect } from "react";
import { Navbar, Nav, Button, Offcanvas, Card, Container, Modal, Carousel } from "react-bootstrap";
import styled from 'styled-components';
import NiceButton from "../../components/NiceButton";  
import LoginForm from "../public/Login";         
import RegisterForm from "../public/Register";   
import "../../components/Home.css"; 
import { getPosts } from "../../services/postService";
import {  Row, Col } from 'react-bootstrap';
import sea1 from "../../assets/imgs/sea1.jpg";
import sea2 from "../../assets/imgs/sea2.jpg";
import sea3 from "../../assets/imgs/sea4.jpg";
import sea4 from "../../assets/imgs/sea2.jpg";
import logo from "../../assets/imgs/LOGOO.png"

const ModalStyle = styled(Modal.Header)`
  background: linear-gradient(135deg, #465C88 0%, #2d3e5f 100%);
  border: none;
  color: white;

  .btn-close {
    filter: brightness(0) invert(1);
  }
`;


const WaveBackground = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: #E9E3DF; /* اللون الأساسي للخلفية */
  overflow: hidden;
  z-index: -1;
:root {
    --marine-dark: #465C88;
    --marine-blue: #0f5e9c;
    --marine-teal: #FF7A30;
    --marine-sand: #e9e3df;
    --marine-white: #f7f9fc;
}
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
    .news-card {
    border: none;
    border-radius: 16px;
    overflow: hidden;
    background: var(--marine-white);
    box-shadow: 0 8px 20px rgba(10, 42, 67, 0.1);
    transition: transform 250ms ease, box-shadow 250ms ease;
    position: relative;
    height: 100%;
}.news-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 16px 35px rgba(10, 42, 67, 0.25);
}

.news-card .card-img-top {
    height: 220px;
    object-fit: cover;
    border-bottom: 1px solid rgba(15, 94, 156, 0.15);
    padding: 0 !important;
}

.news-card .card-body {
    padding: 20px;
}

.news-card .card-title {
    color: var(--marine-dark);
    font-weight: 700;
    font-size: 1.25rem;
    margin-bottom: 8px;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    overflow: hidden;
    min-height: 2.8em;
}

.news-card .card-text {
    color: #4a5665;
    line-height: 1.5;
    margin-bottom: 14px;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    overflow: hidden;
    min-height: 4.5em;
}

.news-card .btn-primary {
    background: var(--marine-blue);
    border: none;
    border-radius: 8px;
    font-weight: 600;
    box-shadow: 0 4px 10px rgba(15, 94, 156, 0.2);
    transition: background-color 0.2s;
}

.news-card .btn-primary:hover {
    background-color: var(--marine-teal);
    box-shadow: 0 6px 15px rgba(31, 162, 166, 0.3);
}

.news-card .card-footer {
    background: #f0f4f7;
    border-top: 1px dashed rgba(15, 94, 156, 0.15);
    padding: 10px 20px;
}

.card-footer .text-muted {
    font-size: 0.8rem;
    color: #7b8a99 !important;
}

/* Responsive adjustments */
@media (max-width: 992px) {
    .news-card .card-img-top {
        height: 200px;
    }
}

@media (max-width: 576px) {
    .news-card .card-img-top {
        height: 180px;
    }
}
`;


function Home() {
    const images = [sea1, sea2, sea3, sea4];
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [navigationInfo, setNavigationInfo] = useState([]);

    // حالة Offcanvas وحالة وضع التوثيق (تسجيل دخول/تسجيل)
    const [show, setShow] = useState(false);
    const [authMode, setAuthMode] = useState('login'); // 'login' أو 'register'
    
    // حالة Modal لعرض تفاصيل المنشور
    const [showModal, setShowModal] = useState(false);
    const [selectedPost, setSelectedPost] = useState(null);

    useEffect(() => {
        fetchPosts();
    }, []);

    const fetchPosts = async () => {
        try {
            const data = await getPosts();
            const formattedData = data.map((post) => ({
                _id: post._id,
                id: post._id,
                title: post.title,
                text: post.content || post.description,
                description: post.description,
                link: `#post-${post._id}`,
                image: post.postImages && post.postImages.length > 0 
                    ? `http://localhost:4000${post.postImages[0]}` 
                    : "https://via.placeholder.com/300x180/007bff/FFFFFF?text=News",
                postImages: post.postImages || [],
                date: new Date(post.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
            }));
            setNavigationInfo(formattedData);
        } catch (error) {
            console.error("Error fetching posts:", error);
        }
    };

    // slideshow
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prevIndex) =>
                prevIndex === images.length - 1 ? 0 : prevIndex + 1
            );
        }, 2000);
        return () => clearInterval(interval);
    }, [images.length]);

    // دوال التحكم في Offcanvas والوضع (Mode)
    const handleClose = () => {
        setShow(false);
        setAuthMode('login'); // إعادة تعيين الوضع عند الإغلاق
    };
    
    const handleShow = () => {
        setAuthMode('login'); // دائمًا نبدأ بـ Login عند فتح الزر الرئيسي
        setShow(true);
    };
    
    // دوال التبديل: تغير فقط حالة المكون الأب
    const switchToRegister = () => setAuthMode('register');
    const switchToLogin = () => setAuthMode('login');

    // دالة لتحديد المكون الذي سيتم عرضه
    const RenderAuthContent = () => {
        if (authMode === 'login') {
            return (
                <LoginForm 
                    onLoginSuccess={handleClose} 
                    onSwitchToRegister={switchToRegister}
                />
            );
        } else if (authMode === 'register') {
            return (
                <RegisterForm 
                    onClose={handleClose} 
                    onSwitchToLogin={switchToLogin}
                />
            );
        }
        return null; 
    };

    // دوال التحكم في Modal
    const handleViewDetails = (post) => {
        setSelectedPost(post);
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setSelectedPost(null);
    };


    return (
      <>
        <div
            className="home"
            style={{ backgroundImage: `url(${images[currentImageIndex]})` }}
        >
          <WaveBackground>
        <div className="wave"></div>
        <div className="wave"></div>
      </WaveBackground>
            {/* Navbar */}
            {/* <Navbar expand="lg" className="navbar-custom">
                <Container>
                    <Navbar.Brand href="#" className="text-white">
                        MarineCo
                    </Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" className="bg-white" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="ms-auto">
                            <Nav.Link href="#" className="text-white">Home</Nav.Link>
                            <Nav.Link href="#" className="text-white">About</Nav.Link>
                            <Nav.Link href="#" className="text-white">Services</Nav.Link>
                            <Nav.Link href="#" className="text-white">Contact</Nav.Link>
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar> */}
                      
            <div className="hero text-center"> 

               <img src={logo} alt=""  className="items-center" width={"50%"} height={"50%"} style={{marginTop: "40px"}}/>
                <h1 className="site-title" >Tartous Maritime Platform</h1>
                <p className="site-desc">All Marine Services in One Place</p>
                <NiceButton variant="outline-light" size="lg" onClick={handleShow}>
                    Login
                </NiceButton>
            </div></div> 

 {/* Offcanvas */}
            <Offcanvas show={show} onHide={handleClose} placement="start"  style={{ backgroundColor: '#E9E3DF' }}>
                <Offcanvas.Header closeButton>
                  
                    <Offcanvas.Title>
                        {authMode === 'login' ? 'Sign In' : 'Create Account'}
                    </Offcanvas.Title>
                </Offcanvas.Header>
                <Offcanvas.Body>
                    
                    {RenderAuthContent()}
                </Offcanvas.Body>
            </Offcanvas>
             <Container className="my-5">
       <h2 className="text-center mb-4">Latest News & Updates</h2>
      <Row className="justify-content-center">
        {navigationInfo.length > 0 ? (
          navigationInfo.map((item) => (
            <Col md={4} key={item.id} className="mb-4">
              <Card className="h-100 news-card"> 
                <Card.Img 
                  variant="top" 
                  src={item.image} 
                  alt={item.title} 
                  style={{height: '250px', objectFit: 'contain', padding: '10px'}}
                />
                <Card.Body>
                  <Card.Title>{item.title}</Card.Title>
                  <Card.Text style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', height: '50px' }}>
                    {item.text}
                  </Card.Text>
                  <Button 
                    variant="primary" 
                    onClick={() => handleViewDetails(item)}
                    style={{ backgroundColor: '#465C88', borderColor: '#465C88' }}
                  >
                    View Details
                  </Button>
                </Card.Body>
                <Card.Footer>
                  <small className="text-muted">Added: {item.date}</small>
                </Card.Footer>
              </Card>
            </Col>
          ))
        ) : (
          <p className="text-center w-100">No posts available</p>
        )}
      </Row> 
    </Container>

    {/* Modal لعرض تفاصيل المنشور */}
    {selectedPost && (
        <Modal show={showModal} onHide={handleCloseModal} size="lg" centered>
          <ModalStyle>
            <Modal.Title style={{ color: 'white', fontWeight: 'bold' }}>
              📰 {selectedPost.title}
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
                📝 Full Description
              </h5>
              <p style={{ lineHeight: '1.8', color: '#555', whiteSpace: 'pre-wrap', fontSize: '16px' }}>
                {selectedPost.description || selectedPost.text}
              </p>
            </div>
          </Modal.Body>

          <Modal.Footer style={{ borderTop: '1px solid #ddd', padding: '15px' }}>
            <Button variant="secondary" onClick={handleCloseModal} style={{ borderRadius: '4px' }}>
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      )}
        </>
    );
}

export default Home;