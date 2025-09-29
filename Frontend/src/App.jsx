import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Home.jsx";
import Campaign from "./Campaign.jsx";
import Profile from "./Profile.jsx";   // create a simple component for now
import Dashboard from "./Dashboard.jsx"; // same here

function App() {
  return (
    <BrowserRouter basename="/Decentralised-Crowd-Funding-Platform/">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<Campaign />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
