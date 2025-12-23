
import React, { useState, useEffect } from 'react';
import { 
  approveVerification, 
  deleteUser, 
  getVerificationRequests 
} from "../../services/verificationService";
import './verifycompany.css';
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
const VerifyCompany = () => {
  const [verificationRequests, setVerificationRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalAction, setModalAction] = useState('');
  const [modalMessage, setModalMessage] = useState('');

  useEffect(() => {
    fetchVerificationRequests();
  }, []);

  const fetchVerificationRequests = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getVerificationRequests();
      console.log("frontend response:", response);
      
      // Check if response is an array
      if (Array.isArray(response)) {
        setVerificationRequests(response);
      } 
      // If response has a verification property that's an array
      else if (response.verification && Array.isArray(response.verification)) {
        setVerificationRequests(response.verification);
      }
      // If response has a data property that's an array
      else if (response.data && Array.isArray(response.data)) {
        setVerificationRequests(response.data);
      }
      else {
        console.log('Unexpected response structure:', response);
        setError('Unexpected response structure from server');
      }
    } catch (err) {
      setError('Error loading verification requests: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async(companyUserID) => {
    const response = await approveVerification(companyUserID);
    return response;
     
  };

  const handleReject = async(companyUserID) => {
    const response = await deleteUser(companyUserID);
    return response;
  };


  // View document in new tab

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner-large"></div>
        <p>Loading verification requests...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-icon">⚠️</div>
        <h3>Error Loading Data</h3>
        <p>{error}</p>
        <button onClick={fetchVerificationRequests} className="btn-primary">
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="verify-company-container">
       <WaveBackground>
        <div className="wave"></div>
        <div className="wave"></div>
      </WaveBackground>
      <div className="dashboard-header">
        <div className="header-content">
          <h1>Company Verification Dashboard</h1>
          <p className="header-subtitle">
            Review and manage company verification requests
          </p>
        </div>
        
        <div className="header-actions">
          <div className="request-count">
            <span className="count-number">{verificationRequests.length}</span>
            <span className="count-label">Pending Requests</span>
          </div>
          <button 
            onClick={fetchVerificationRequests} 
            className="btn-refresh"
            title="Refresh requests"
          >
            🔄 Refresh
          </button>
        </div>
      </div>

      {verificationRequests.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <h3>No Pending Requests</h3>
          <p>All verification requests have been processed.</p>
        </div>
      ) : (
        <div className="requests-list">
          {verificationRequests.map((request) => (
            <div key={request._id} className="request-card">
              <div className="card-header">
                <div className="company-info">
                  <h3 className="company-name">{request.companyName}</h3>
                  <div className="company-meta">
                    <span className="meta-item">
                      📞 {request.phoneNumber}
                    </span>

                    <span className="meta-item">
                      👤 User ID: {request.companyUserID}
                    </span>
                  </div>
                </div>
                <div className="status-badge pending">Pending</div>
              </div>

              {request.description && (
                <div className="description-section">
                  <h4>Description</h4>
                  <p className="description-text">{request.description}</p>
                </div>
              )}

              {request.documents && request.documents.length > 0 && (
                <div className="documents-section">
                  <div className="section-header">
                    <h4>Submitted Documents ({request.documents.length})</h4>
                    <small>Click to view full size</small>
                  </div>
                  <div className="documents-preview">
                    {request.documents.map((doc, index) => (
                      <div 
                        key={index} 
                        className="document-thumbnail"
                      
                        title="Click to view document"
                      >
                        <div className="thumbnail-container">
                          <img 
                            src={doc.startsWith('http') ? doc : `http://localhost:4000${doc}`}
                            alt={`Document ${index + 1}`}
                            className="thumbnail-image"
                            onError={(e) => {
                              e.target.src = '/placeholder-document.png';
                              e.target.className = 'thumbnail-image placeholder';
                            }}
                          />
                        </div>
                        <span className="document-label">Doc {index + 1}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="card-footer">
                <div className="action-buttons">
                  <button
                    onClick={() => handleApprove(request.companyUserID)}
                    className="btn-approve"
                  >
                    <span className="btn-icon">✓</span>
                    Approve Company
                  </button>
                  <button
                    onClick={() => handleReject(request.companyUserID)}
                    className="btn-reject"
                  
                  >
                    <span className="btn-icon">✗</span>
                    Reject & Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default VerifyCompany;