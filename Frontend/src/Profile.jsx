/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import { ethers } from "ethers";
import campaignABI from "./abis/Campaign.json";
import factoryABI from "./abis/CampaignFactory.json";
import "./Profile.css";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";

const factoryAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

const Profile = () => {
  const [walletAddress, setWalletAddress] = useState("");
  const [walletBalance, setWalletBalance] = useState("");
  const [myCampaigns, setMyCampaigns] = useState([]);
  const [myContributions, setMyContributions] = useState([]);

  useEffect(() => {
    connectWallet();
  }, []);

  // Connect wallet
  const connectWallet = async () => {
    if (!window.ethereum) return alert("Please install MetaMask!");

    const provider = new ethers.BrowserProvider(window.ethereum);
    const accounts = await provider.send("eth_requestAccounts", []);
    const account = accounts[0];
    setWalletAddress(account);

    const balance = await provider.getBalance(account);
    setWalletBalance(ethers.formatEther(balance));

    fetchUserData(account, provider);
  };

  // Fetch user's campaigns and contributions
  const fetchUserData = async (account, provider) => {
    try {
      const signer = provider.getSigner();
      const factory = new ethers.Contract(factoryAddress, factoryABI, signer);

      const deployedCampaigns = await factory.getDeployedCampaigns(); // returns array of addresses

      const campaignsCreated = [];
      const contributionsMade = [];

      for (const addr of deployedCampaigns) {
        const campaign = new ethers.Contract(addr, campaignABI, signer);

        const manager = await campaign.manager();
        const raised = await campaign.raisedAmount();
        const target = await campaign.target();
        const title = await campaign.title(); 

        // If user is manager, add to campaignsCreated
        if (manager.toLowerCase() === account.toLowerCase()) {
          campaignsCreated.push({
            address: addr,
            title,
            raised: ethers.formatEther(raised),
            goal: ethers.formatEther(target),
          });
        }

        // Check user's contribution
        const contribution = await campaign.contributors(account);
        if (contribution > 0n) {
          contributionsMade.push({
            campaignAddress: addr,
            amount: ethers.formatEther(contribution),
          });
        }
      }

      setMyCampaigns(campaignsCreated);
      setMyContributions(contributionsMade);
    } catch (err) {
      console.error("Error fetching user data:", err);
    }
  };

  return (
    <>
      <Header />

      <div className="profile-container">
        <h2>My Profile</h2>

        <div className="wallet-info">
          <p><b>Wallet Address:</b> {walletAddress}</p>
          <p><b>Wallet Balance:</b> {walletBalance} ETH</p>
        </div>

        <div className="dashboard-sections">
          {/* Contributions */}
          <div className="section">
            <h3>My Contributions</h3>
            {myContributions.length > 0 ? (
              <ul>
                {myContributions.map((c, index) => (
                  <li key={index}>
                    Contributed {c.amount} ETH to <span className="addr">{c.campaignAddress}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p>No contributions yet.</p>
            )}
          </div>

          {/* Campaigns */}
          <div className="section">
            <h3>My Campaigns</h3>
            {myCampaigns.length > 0 ? (
              <ul>
                {myCampaigns.map((c, index) => (
                  <li key={index}>
                    <b>{c.title}</b> (<span className="addr">{c.address}</span>) - Raised {c.raised} ETH / Goal {c.goal} ETH
                  </li>
                ))}
              </ul>
            ) : (
              <p>You haven’t created any campaigns yet.</p>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Profile;
