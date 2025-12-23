import React, { useState, useEffect } from "react";
import { getUserID } from "../../utils/auth";
import { createVerificationRequest } from "../../services/verificationService";
import { getUserDetails } from "../../services/authService";
import styled from 'styled-components';
import sea from "../../assets/imgs/sea.jpg";
import "./company.css";


const StyledWrapper = styled.div`
  /* التوسيط الأساسي والخلفية (فاتحة) */
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  min-height: 100vh;
  background: 
      linear-gradient(rgba(12, 21, 39, 0.6), rgba(1, 6, 15, 0.6)), 
      url(${sea});
  background-size: cover;
  background-position: center;
  
  padding: 20px;

  /* حاوية التوسيط الخارجية */
  .container {
    position: relative;
    width: 100%;
    max-width: 900px; 
    display: flex;
    flex-direction: column;
    gap: 30px;
    overflow: visible;
  }

  /* قسم معلومات الشركة الحالية */
  .current-company-info {
    width: 100%;
    padding: 30px;
    border-radius: 12px;
    background: #E9E3DF;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);

    h2 {
      color: #333333;
      margin-bottom: 20px;
      border-bottom: 2px solid #FF7A30;
      padding-bottom: 10px;
    }

    .info-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;

      @media (max-width: 768px) {
        grid-template-columns: 1fr;
      }

      .info-item {
        p {
          margin: 5px 0;
          
          strong {
            color: #465C88;
          }

          &:not(:first-child) {
            color: #666;
          }
        }
      }
    }
  }

  
  /* صندوق النموذج الرئيسي (Verification Box) */
  .verification-box {
    position: relative;
    width: 100%;
    z-index: 1;
    padding: 30px;
    border-radius: 12px; 
    background: #E9E3DF;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
    top: auto;
    left: auto;
    transform: none;
  }

  .verification-box h2 {
    font-size: 1.8em;
    color: #333333;
    text-align: center;
    margin-bottom: 25px;
    border-bottom: 2px solid #FF7A30;
    padding-bottom: 15px;
  }

  form {
    width: 100%;
    padding: 0;
  }
  
  /* أنماط حقول الإدخال والـ Label */
  .input-box {
    position: relative;
    margin: 25px 0;
  }
  
  input, textarea {
    width: 100%;
    height: 45px;
    background: #ffffff;
    border: 1px solid #E9E3DF; 
    outline: none;
    border-radius: 8px; 
    font-size: 1em;
    color: #333333; 
    padding: 0 15px;
    transition: 0.3s ease;
    resize: vertical; 
    
    padding-top: ${props => props.type === 'textarea' ? '15px' : '0'}; 
    height: ${props => props.type === 'textarea' ? '120px' : '45px'};
  }
  
  textarea {
    border-radius: 12px; 
    height: 120px; 
    padding: 15px; 
  }
  
  label {
    position: absolute;
    top: 50%;
    left: 15px;
    transform: translateY(-50%);
    font-size: 1em;
    pointer-events: none;
    transition: 0.3s ease;
    color: #777777; 
    
    &.textarea-label {
      top: 15px;
      transform: translateY(0);
    }
  }

  /* تحريك Label عند الكتابة أو التركيز */
  input:focus ~ label,
  input.valid ~ label, 
  textarea:focus ~ label,
  textarea.valid ~ label,
  input[value]:not([value=""]) ~ label,
  input:focus ~ label {
    top: -10px;
    left: 10px;
    font-size: 0.8em;
    background: #E9E3DF;
    padding: 0 6px;
    color: #465C88; 
  }

  input:focus, 
  textarea:focus {
    border-color: #465C88; 
    box-shadow: 0 0 0 1px #465C88;
  }
  
  /* أنماط زر الإرسال */
  .btn {
  margin-top: 30px;
    width: 100%;
    height: 45px;
    background: #FF7A30; 
    border: none;
    outline: none;
    border-radius: 8px;
    cursor: pointer;
    font-size: 1em;
    color: #ffffff;
    font-weight: 600;
    transition: background 0.3s, opacity 0.3s;
    
    &:hover {
      background: rgba(255, 122, 48, 80%);
    }
    &:disabled {
      background: #cccccc;
      color: #666;
      cursor: not-allowed;
    }
  }
  
  /* تنسيق رفع الملفات */
  .file-upload-label {
    margin-top: 10px;
    margin-bottom: 20px;
    display: block;
    cursor: pointer;
    padding: 15px;
    
    border: 1px dashed #cccccc; 
    border-radius: 8px; 
    
    text-align: center;
    transition: border-color 0.3s ease, background-color 0.3s;
    color: #000000;

    &:hover {
      border-color: #465C88;
      background-color: #f0f8ff; 
    }
  }

  .file-upload-design {
    display: flex;
    flex-direction: column;
    align-items: center;
    color: #333333;
    
    svg {
      fill: #465C88; 
      height: 2em;
      margin-bottom: 5px;
    }
    p {
      margin: 2px 0;
    }
    .browse-button {
      color: #465C88;
      font-weight: 600;
      margin-top: 5px;
      text-decoration: none;
    }
  }
  
  .selected-files-count {
      color: #465C88;
      font-size: 0.9em;
      text-align: center;
      margin-top: 10px;
      margin-bottom: 20px;
  }
`;

/* * -------------------------------------------------- 
 * 2. مكون Profile (Profile Component) - تم تصحيح الـ JSX
 * -------------------------------------------------- 
 */
const Profile = () => {
  const userID = getUserID();
  const [companyName, setCompanyName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [description , setDescription] = useState("");
  const [images, setImages] = useState(null);
  const [loading, setLoading] = useState(false);
  const [currentCompanyInfo, setCurrentCompanyInfo] = useState(null);

  useEffect(() => {
    if (userID) {
      fetchCurrentCompanyInfo();
    }
  }, [userID]);

  const fetchCurrentCompanyInfo = async () => {
    try {
      const data = await getUserDetails(userID);
      setCurrentCompanyInfo(data);
    } catch (err) {
      console.error("Error fetching company info:", err);
    }
  };

  const handleImagesChange = (e) => {
    setImages([...e.target.files]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("companyUserID", userID );
      formData.append("description", description);
      formData.append("companyName", companyName);
      formData.append("phoneNumber", phoneNumber);
      
      if(images){
        images.forEach((img) => {
          formData.append("images", img);
        });
      }

      const res = await createVerificationRequest(formData);
      console.log("Verification Request created:", res);

      alert("Request added successfully!");

      setDescription("");
      setPhoneNumber("");
      setCompanyName("");
      setImages(null);
    } catch (err) {
      console.error(err);
      alert("❌ Error adding sending request ");
    } finally {
      setLoading(false);
    }
  };

  return (
    <StyledWrapper>
      <div className="container">
        {currentCompanyInfo && (
          <div className="current-company-info">
            <h2>📋  - Your Company Information</h2>
            <div className="info-grid">
              <div className="info-item">
                <p><strong>Company Name:</strong></p>
                <p>{currentCompanyInfo.companyName || currentCompanyInfo.fullName || "Not set"}</p>
              </div>
              <div className="info-item">
                <p><strong>Full Name:</strong></p>
                <p>{currentCompanyInfo.fullName}</p>
              </div>
              <div className="info-item">
                <p><strong>Email:</strong></p>
                <p>{currentCompanyInfo.userEmail}</p>
              </div>
              <div className="info-item">
                <p><strong>Phone Number:</strong></p>
                <p>{currentCompanyInfo.phoneNumber}</p>
              </div>
              <div className="info-item">
                <p><strong>Verification Status:</strong></p>
                <p style={{color: currentCompanyInfo.isVerified ? '#27ae60' : '#e74c3c', fontWeight: 'bold'}}>
                  {currentCompanyInfo.isVerified ? '✓ Verified' : '⏳ Pending Verification'}
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="verification-box">
          <h2>Submit Verification Request</h2> 
          <form onSubmit={handleSubmit}>
            
            {/* 🛑 حقل اسم الشركة - التصحيح */}
            <div className="input-box">
              <input 
                type="text" 
                value={companyName} 
                onChange={(e) => setCompanyName(e.target.value)} 
                required 
                className={companyName ? 'valid' : ''} 
              />
              <label>Company Name</label>
            </div>

            {/* 🛑 حقل رقم الهاتف - التصحيح */}
            <div className="input-box">
              <input 
                type="number" 
                value={phoneNumber} 
                onChange={(e) => setPhoneNumber(e.target.value)} 
                required 
                className={phoneNumber ? 'valid' : ''} 
              />
              <label>Phone Number</label>
            </div>

            {/* 🛑 حقل الوصف (Textarea) - التصحيح */}
            <div className="input-box">
              <textarea 
                value={description} 
                onChange={(e) => setDescription(e.target.value)} 
                required 
                className={description ? 'valid' : ''} 
              />
              <label className="textarea-label">Description (of Company)</label>
            </div>
            
            {/* 🛑 قسم رفع الملفات - التصحيح (باستخدام المخصص المنسق) */}
          
          <input className="file-inputtt" type="file" multiple accept="image/*" onChange={handleImagesChange} /><br />


            {images && (
              <p className="selected-files-count">
                Selected files: {images.length}
              </p>
            )}

            {/* زر الإرسال */}
            <button type="submit" className="btn" disabled={loading}>
              {loading ? "Sending Request..." : "Submit Verification Request"}
            </button>
            
          </form>
        </div>

      </div>
    </StyledWrapper>
  );
};

export default Profile;