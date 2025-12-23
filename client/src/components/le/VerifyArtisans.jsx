// import React from 'react'

// const VerifyArtisans = () => {
//   return (
//     <div>VerifyArtisans</div>
//   )
// }

// export default VerifyArtisans
// import { useEffect, useState } from "react";
// import { getUnverifiedArtisans } from "../../services/adminService";

// const VerifyArtisans = () => {
//   const [artisans, setArtisans] = useState([]);

//   useEffect(() => {
//     const fetchArtisans = async () => {
//       try {
//         const data = await getUnverifiedArtisans();
//         setArtisans(data.artisans);
//       } catch (err) {
//         console.error("Failed to fetch unverified artisans:", err);
//       }
//     };
//     fetchArtisans();
//   }, []);

//   return (
//     <div>
//       <h2>Unverified Artisans</h2>
//       {artisans.map(a => (
//         <div key={a._id}>
//           <p>Name: {a.fullName}</p>
//           <p>Email: {a.userEmail}</p>
//           <p>Phone: {a.phoneNumber}</p>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default VerifyArtisans;
import { useEffect, useState } from "react";
import { getVerificationRequests } from "../../services/userService";
import { verifyArtisan } from "../../services/adminService";
import { Link } from "react-router-dom";
import AdminNavbar from "../../components/AdminNavbar";
import './verify.css'
const VerificationRequests = () => {
  const [requests, setRequests] = useState([]);
  const [reFetch,setRefetch] = useState("");
  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const data = await getVerificationRequests();
        setRequests(data.requests);
      } catch (err) {
        console.error("Failed to fetch verification requests:", err);
      }
    };
    fetchRequests();
  }, [reFetch]);
  async function handleVerify(ID){
    console.log(ID)
    const temp = await verifyArtisan(ID);
    setRefetch(ID);
    return temp ;
  }
  return (
    <div>
      <AdminNavbar/>
      {requests.length === 0 ? (
        <p>No requests found</p>
      ) : (<>
        <div className="container2">
          {

            requests.map((req) => (
              (!req.artisanID.isVerified) && (
                
                <div className="card2">
            <div key={req._id} className="verified-card">
            <p className="inf"><strong>Artisan Name:</strong> {req.artisanID.fullName}</p>
            <p className="inf"><strong>Email:</strong> {req.artisanID.userEmail}</p>
            <p className="inf"><strong>Full Name:</strong> {req.fullName}</p>
            <p className="inf"><strong>Submitted At:</strong> {new Date(req.createdAt).toLocaleString()}</p>
            </div>

            <div className="img2">
            <img src={`http://localhost:4000${req.documentImage}`} alt="Doc" className="verImg" />
            <button onClick={()=>handleVerify(req.artisanID)} className="btn2">Verify</button>
            </div>

          </div>
          
        )
      ))
      }
        </div>
      </>
      )}
    </div>
  );
};

export default VerificationRequests;
