
import React from "react";
import "../pages/artisan/AllOrders.css";
import {
  acceptOrderByArtisan,
  rejectOrderByArtisan,
  verifyDoneByUser,
} from "../services/orderService";

import { verifyPayment } from "../services/adminService";

import StarRate from "./StarRate";
function NewOrder({ IDofOrder, openModal, ...order }) {
  const handleAccept = async () => {
    try {
      await acceptOrderByArtisan(IDofOrder);
    } catch (error) {
      console.error(error);
    }
  };

  const handleReject = async () => {
    try {
      await rejectOrderByArtisan(IDofOrder);
    } catch (error) {
      console.error(error);
    }
  };


  const userdone = async () => {
    try {
      await verifyDoneByUser(IDofOrder);
    } catch (error) {
      console.error(error);
    }
  };

  const verifyPaymentByAdmin = async () => {
    try {
      await verifyPayment(IDofOrder);
    } catch (error) {
      console.error(error);
    }
  };

  function StatusType() {
    // artisan buttons
    if (order.role === "artisan") {
      switch (order.status) {
        case "waiting for artist to accept order":
          return (
            <>
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  flexDirection: "column",
                }}
              >
                <button
                  style={{
                    backgroundColor: "#e95a61",
                    color: "white",
                    fontSize: "15px",
                    padding: "10px 30px",
                    border: "none",
                    borderRadius: "10px",
                    marginBottom: "10px",
                    cursor: "pointer",
                    boxShadow: "0px 4px 4px rgba(0,0,0,0.1)",
                  }}
                  onClick={handleAccept}
                >
                  Accept
                </button>
                <button
                  style={{
                    backgroundColor: "#e95a61",
                    color: "white",
                    fontSize: "15px",
                    padding: "10px 30px",
                    border: "none",
                    borderRadius: "10px",
                    marginBottom: "10px",
                    cursor: "pointer",
                    boxShadow: "0px 3px 3px rgba(0,0,0,0.2)",
                  }}
                  onClick={handleReject}
                >
                  Reject
                </button>
              </div>
            </>
          );
        case "waiting for user to pay":
          return (
            <>
              <p style={{ fontSize: "20px" }}>waiting for user to pay</p>
            </>
          );
        case "in progress":
          return (
            <>
              <p style={{ fontSize: "20px" }}>
                the customer has paid, you can start working
              </p>
            </>
          );
        case "done":
          return (
            <>
              <p style={{ fontSize: "20px" }}>
                The order has been completed successfully
              </p>
            </>
          );
      }
    }
    // user buttons
    if (order.role === "buyer") {
      switch (order.status) {
        case "waiting for artist to accept order":
          return (
            <>
              <p style={{ fontSize: "20px" }}>
                sorry,you have to wait until the artisan's request is accepted
              </p>
            </>
          );
        case "waiting for user to pay":
          return (
            <>
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                <p style={{ fontSize: "20px" }}>
                  please proceed with the payment so that the work can begin{" "}
                </p>
                <button
                  style={{
                    backgroundColor: "#e95a61",
                    color: "white",
                    fontSize: "15px",
                    padding: "10px 30px",
                    border: "none",
                    borderRadius: "10px",
                    marginBottom: "10px",
                    cursor: "pointer",
                    boxShadow: "0px 3px 3px rgba(0,0,0,0.2)",
                  }}
                  onClick={openModal}
                >
                  Pay
                </button>
              </div>
            </>
          );
        case "in progress":
          return (
            <>
              <p style={{ fontSize: "20px" }}>
                Your request is currently being processed. you will be notified
                once it is completed.
              </p>
            </>
          );

        case "done":
          return (
            <>
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  flexDirection: "column",
                  gap: "20px",
                }}
              >
                <p style={{ fontSize: "20px" }}>
                  we hope you liked the service. if everything is as you
                  requested, please press done
                </p>
                <StarRate />
                <button
                  style={{
                    backgroundColor: "#e95a61",
                    color: "white",
                    fontSize: "15px",
                    padding: "10px 30px",
                    border: "none",
                    borderRadius: "10px",
                    marginBottom: "10px",
                    cursor: "pointer",
                    boxShadow: "0px 3px 3px rgba(0,0,0,0.2)",
                  }}
                  onClick={userdone}
                >
                  Done
                </button>
              </div>
            </>
          );
      }
    }
    // admin
    if (order.role === "admin") {
      switch (order.status) {
        case "waiting for artist to accept order":
          return (
            <>
              <p style={{ fontSize: "20px" }}>
                The order has been placed by the customer,pending confirmation
                from the artisan
              </p>
            </>
          );
        case "waiting for user to pay":
          return (
            <>
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                <p style={{ fontSize: "20px" }}>
                  The request has been accepted by the artisan , waiting for the
                  customer to make the payment
                </p>
                <button
                  style={{
                    backgroundColor: "#e95a61",
                    color: "white",
                    fontSize: "15px",
                    padding: "10px 30px",
                    border: "none",
                    borderRadius: "10px",
                    marginBottom: "10px",
                    cursor: "pointer",
                    boxShadow: "0px 3px 3px rgba(0,0,0,0.2)",
                  }}
                  onClick={verifyPaymentByAdmin}
                >
                  verify payment
                </button>
              </div>
            </>
          );
        case "in progress":
          return (
            <>
              <p style={{ fontSize: "20px" }}>
                The order has entered the execution phase.
              </p>
            </>
          );
        case "done":
          return (
            <>
              <p style={{ fontSize: "20px" }}>the order has been completed</p>
            </>
          );
      }
    }
  }

  return (
    <div
      style={{
        // border: "2px solid #ccc",
        borderRadius: "10px",
        padding: "15px",
        width: "30%",
        minHeight: "350px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        flexDirection: "column",
        gap: "10px",
        marginBottom: "10px",
        background: "#ffff",
        boxShadow: "0px 4px 4px rgba(0,0,0,0.1)",
      }}
    >
      <p style={{ fontSize: "20px" }}>
        <b style={{ color: "#e95a61" }}>Product Name: </b>
        {order.title}
      </p>
      <p style={{ fontSize: "20px" }}>
        <b style={{ color: "#e95a61" }}>Color: </b>

        {order.color}
      </p>
      <p style={{ fontSize: "20px" }}>
        <b style={{ color: "#e95a61" }}>Quantity: </b>
        {order.pieces}
      </p>
      <p style={{ fontSize: "20px" }}>
        <b style={{ color: "#e95a61" }}>Size: </b>
        {order.size}
      </p>
      <p style={{ fontSize: "20px" }}>
        <b style={{ color: "#e95a61" }}>Notes: </b>
        {order.preferences}
      </p>
      <p style={{ fontSize: "20px" }}>
        <b style={{ color: "#e95a61" }}>Shipping address : </b>
        {order.shippingAddress}
      </p>
      {StatusType()}
    </div>
  );
}
export default NewOrder;
