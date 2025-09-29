/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import "./Dashboard.css";
import { ethers } from "ethers";
import campaignABI from "./abis/Campaign.json";
import factoryABI from "./abis/CampaignFactory.json";

const factoryAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

function Dashboard() {
  const [account, setAccount] = useState("");
  const [summary, setSummary] = useState({
    totalCampaigns: 0,
    totalFunds: "0",
    myCampaigns: [],
    myContributions: [],
  });

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      if (!window.ethereum) return alert("Install MetaMask!");

      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const user = await signer.getAddress();
      setAccount(user);

      const factory = new ethers.Contract(factoryAddress, factoryABI, signer);

      const deployedCampaigns = await factory.getDeployedCampaigns();

      let totalFunds = 0n;
      const myCampaigns = [];
      const myContributions = [];

      for (const addr of deployedCampaigns) {
        const campaign = new ethers.Contract(addr, campaignABI, signer);

        const raised = await campaign.raisedAmount();
        totalFunds += raised;

        const target = await campaign.target();
        const manager = await campaign.manager();
        const title = await campaign.title();

        // If user is manager, add to myCampaigns
        if (manager.toLowerCase() === user.toLowerCase()) {
          myCampaigns.push({
            address: addr,
            title,
            raised,
            goal: target,
          });
        }

        // User's contribution
        const contribution = await campaign.contributors(user);
        if (contribution > 0n) {
          myContributions.push({
            campaignAddress: addr,
            title,
            amount: contribution,
          });
        }
      }

      setSummary({
        totalCampaigns: deployedCampaigns.length,
        totalFunds: ethers.formatEther(totalFunds),
        myCampaigns,
        myContributions,
      });
    } catch (err) {
      console.error("Error loading dashboard:", err);
    }
  };

  return (
    <>
      <Header />
      <div className="dashboard-container">
        <h2>My Dashboard</h2>

        <div className="dashboard-summary">
          <div className="card">
            <h3>Total Campaigns</h3>
            <p>{summary.totalCampaigns}</p>
          </div>
          <div className="card">
            <h3>Total Funds Raised</h3>
            <p>{summary.totalFunds} ETH</p>
          </div>
        </div>

        <div className="dashboard-section">
          <h3>My Campaigns</h3>
          {summary.myCampaigns.length > 0 ? (
            <ul>
              {summary.myCampaigns.map((c, idx) => (
                <li key={idx}>
                  <b>{c.title}</b> ({c.address}) - Raised: {ethers.formatEther(c.raised)} ETH / Goal: {ethers.formatEther(c.goal)} ETH
                </li>
              ))}
            </ul>
          ) : (
            <p>No campaigns created yet.</p>
          )}
        </div>

        <div className="dashboard-section">
          <h3>My Contributions</h3>
          {summary.myContributions.length > 0 ? (
            <ul>
              {summary.myContributions.map((c, idx) => (
                <li key={idx}>
                  Contributed {ethers.formatEther(c.amount)} ETH to <b>{c.title}</b> ({c.campaignAddress})
                </li>
              ))}
            </ul>
          ) : (
            <p>No contributions yet.</p>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Dashboard;
