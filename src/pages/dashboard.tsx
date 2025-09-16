// src/pages/Dashboard.js
import React from "react";
import { Link } from "react-router-dom";
import "../App.css";
import { faUnderline } from "@fortawesome/free-solid-svg-icons";

const Dashboard = () => {
  const summary = {
    policies: 12,
    requests: 5,
    completed: 20
  };

  const cardData = [
    { title: "Policies", number: summary.policies, link: "/products", gradient: "linear-gradient(135deg, #667eea, #764ba2)" },
    { title: "New Valuation Requests", number: summary.requests, link: "/requests", gradient: "linear-gradient(135deg, #6598f6ff, #fda085)" },
    { title: "Valuations Completed", number: summary.completed, link: "/completed", gradient: "linear-gradient(135deg, #43cea2, #185a9d)" }
  ];

  return (
    <div style={{ fontFamily: "Arial, sans-serif",  minHeight: "100vh" }}>
      <main style={{ flex: 1, padding: "30px 40px" }}>
        <h1 style={{ marginBottom: "10px",marginTop: "0px", fontSize: "40px", color: "#07327cff",textAlign:"center",textDecoration:"Underline", fontWeight:"bold"  }}>Welcome Valuer</h1>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px", marginBottom: "40px" }}>
          {cardData.map((card, idx) => (
            <Link key={idx} to={card.link} style={{ textDecoration: "none" }}>
              <div style={{ background: card.gradient, color: "#fff", padding: "25px 20px", borderRadius: "12px", boxShadow: "0 10px 20px rgba(0,0,0,0.15)", transition: "transform 0.2s, box-shadow 0.2s" }} onMouseOver={e => { e.currentTarget.style.transform = "translateY(-5px)"; e.currentTarget.style.boxShadow = "0 15px 25px rgba(0,0,0,0.3)" }} onMouseOut={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 10px 20px rgba(0,0,0,0.15)" }}>
                <h3 style={{ fontSize: "18px", marginBottom: "15px" }}>{card.title}</h3>
                <p style={{ fontSize: "32px", fontWeight: "bold", margin: 0 }}>{card.number}</p>
              </div>
            </Link>
          ))}
        </div>
        <div style={{ overflowX: "auto" }}>
          
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
