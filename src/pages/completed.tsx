// src/pages/Completed.js
import React from "react";
import Navbar from "../components/navbar.tsx";
import Sidebar from "../components/sidebar.tsx";
const Completed = () => {
  return (
    <>
    <Navbar/>
        <Sidebar/>
    <div style={{ padding: "20px" }}>
      <h2>Completed Valuations</h2>
      {/* Show completed valuations here */}
    </div>
    </>
  );
};

export default Completed;
