import React from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import Login from './components/login.tsx';
import Navbar from './components/navbar.tsx';
import Sidebar from './components/sidebar.tsx';
import Dashboard from './pages/dashboard.tsx';
import Products from './pages/products.tsx';
import Profile from './pages/profile.tsx';
import PolicyDetails from "./pages/PolicyDetails.tsx";
import Completed from "./pages/completed.tsx";
import Requests from "./pages/requests.tsx";


// A layout component that adds Navbar + Sidebar
const MainLayout = () => (
  <>
    <Navbar />
    <Sidebar />
    <div style={{ marginLeft: "220px", marginTop: "60px", padding: "20px" }}>
      <Outlet /> {/* this renders the child route content */}
    </div>
  </>
);

function App() {
  return (
    <Router>
      <Routes>
        {/* Login page has no navbar/sidebar */}
        <Route path="/" element={<Login />} />

        {/* All these routes share the layout */}
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/products" element={<Products />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/policies/:id" element={<PolicyDetails />} />
          <Route path="/requests" element={<Requests />} />
          <Route path="/completed" element={<Completed />} />


        </Route>
      </Routes>
    </Router>
  );
}

export default App;
