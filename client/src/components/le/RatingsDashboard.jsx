import React, { useEffect, useState } from 'react'
import {getAllRatings} from "../../services/adminService"
import { Link } from 'react-router-dom';
import AdminNavbar from '../../components/AdminNavbar';
import "./Rating.css"
const RatingsDashboard = () => {

  const [ratings , setRatings ] = useState([]);

  useEffect(() => {
    async function fetchOrders() {
      try {
        const response = await getAllRatings();
        if (response.success) {
          setRatings(response.ratings); // ✅ set only the array
        }
      } catch (error) {
        console.error("Error fetching orders:", error);
      }
    }
    fetchOrders();
  }, []);
  return (
    <div>
      <AdminNavbar/>
      <div className="containerRating">
      {/* {ratings.length > 0 ? (
        <ul>
          {ratings.map(rating => (
            <li key={rating._id} >
              <strong>Rating ID:</strong> {rating._id} <br />
              <strong>Rating :</strong> {rating.ratingNumber}<br />
              <strong>User Email :</strong> {rating.userID.userEmail}<br />
              <strong>User Phone Number :</strong> {rating.userID.phoneNumber} <br />
            </li>
          ))}
        </ul>
      ) : (
        <p>No Ratings found</p>
      )} */}
      <div className="rating">
        <ul>
            <li className='list'>
              <strong>Rating ID:</strong> 34566 <br />
              <strong>Rating :</strong> 4<br />
              <strong>User Email :</strong>grggg@gmail.com <br />
              <strong>User Phone Number :</strong> 098765433 <br />
            </li>
        </ul>
        </div>
      <div className="rating">
        <ul>
            <li className='list'>
              <strong>Rating ID:</strong> 34566 <br />
              <strong>Rating :</strong> 4<br />
              <strong>User Email :</strong>grggg@gmail.com <br />
              <strong>User Phone Number :</strong> 098765433 <br />
            </li>
        </ul>
        </div>
      <div className="rating">
        <ul>
            <li className='list'>
              <strong>Rating ID:</strong> 34566 <br />
              <strong>Rating :</strong> 4<br />
              <strong>User Email :</strong>grggg@gmail.com <br />
              <strong>User Phone Number :</strong> 098765433 <br />
            </li>
        </ul>
        </div>
      <div className="rating">
        <ul>
            <li className='list'>
              <strong>Rating ID:</strong> 34566 <br />
              <strong>Rating :</strong> 4<br />
              <strong>User Email :</strong>grggg@gmail.com <br />
              <strong>User Phone Number :</strong> 098765433 <br />
            </li>
        </ul>
        </div>
      <div className="rating">
        <ul>
            <li className='list'>
              <strong>Rating ID:</strong> 34566 <br />
              <strong>Rating :</strong> 4<br />
              <strong>User Email :</strong>grggg@gmail.com <br />
              <strong>User Phone Number :</strong> 098765433 <br />
            </li>
        </ul>
        </div>
      <div className="rating">
        <ul>
            <li className='list'>
              <strong>Rating ID:</strong> 34566 <br />
              <strong>Rating :</strong> 4<br />
              <strong>User Email :</strong>grggg@gmail.com <br />
              <strong>User Phone Number :</strong> 098765433 <br />
            </li>
        </ul>
        </div>
      <div className="rating">
        <ul>
            <li className='list'>
              <strong>Rating ID:</strong> 34566 <br />
              <strong>Rating :</strong> 4<br />
              <strong>User Email :</strong>grggg@gmail.com <br />
              <strong>User Phone Number :</strong> 098765433 <br />
            </li>
        </ul>
        </div>


        </div>
    </div>
  )
}

export default RatingsDashboard