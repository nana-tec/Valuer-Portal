// src/pages/Requests.js
import React from "react";
import Navbar from "../components/navbar.tsx";
import Sidebar from "../components/sidebar.tsx";
const Requests = () => {
  return (
     <>
      <Navbar />
      <Sidebar />
    <div style={{ padding: "20px" }}>
      <h2>New Valuation Requests</h2>
      {/* Show requests here */}
    </div>
    </>
  );
};

export default Requests;
