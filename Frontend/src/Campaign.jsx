import React, { useState, useEffect } from "react";
import { ethers } from "ethers";
import factoryABI from "./abis/CampaignFactory.json";
import campaignABI from "./abis/Campaign.json";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import "./Campaign.css";

const factoryAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

function Campaign() {
  const [factoryContract, setFactoryContract] = useState(null);
  const [campaignContract, setCampaignContract] = useState(null);
  const [account, setAccount] = useState("");
  const [campaigns, setCampaigns] = useState([]);
  const [selectedCampaign, setSelectedCampaign] = useState("");
  const [campaignInfo, setCampaignInfo] = useState({});

  // Inputs
  const [newTitle, setNewTitle] = useState("");
  const [newTarget, setNewTarget] = useState("");
  const [newDeadline, setNewDeadline] = useState("");
  const [newMinContribution, setNewMinContribution] = useState(""); // added
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [recipient, setRecipient] = useState("");
  const [value, setValue] = useState("");
  const [requestId, setRequestId] = useState("");

  // Initialize factory & accounts
  useEffect(() => {
    const init = async () => {
      if (!window.ethereum) return alert("Please install MetaMask!");
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();

      const factory = new ethers.Contract(factoryAddress, factoryABI, signer);
      setFactoryContract(factory);

      const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
      setAccount(accounts[0]);

      const deployed = await factory.getDeployedCampaigns();
      setCampaigns(deployed);
    };
    init();
  }, []);

  // Select a campaign
  const handleSelectCampaign = async (address) => {
    const campaign = new ethers.Contract(address, campaignABI, factoryContract.signer);
    setCampaignContract(campaign);
    setSelectedCampaign(address);

    // Fetch campaign stats
    const bal = await campaign.getContractBalance();
    const t = await campaign.target();
    const d = await campaign.deadline();
    const r = await campaign.raisedAmount();
    const title = await campaign.title(); // fetch title

    setCampaignInfo({
      title,
      balance: ethers.formatEther(bal),
      target: ethers.formatEther(t),
      deadline: new Date(Number(d) * 1000).toLocaleString(),
      raised: ethers.formatEther(r),
    });
  };

  // Create a new campaign
  const handleCreateCampaign = async () => {
    if (!newTitle || !newTarget || !newDeadline || !newMinContribution) 
      return alert("Fill all fields");

    try {
      const deadlineTimestamp = Math.floor(new Date(newDeadline).getTime() / 1000);
      const targetWei = ethers.parseEther(newTarget);
      const minContributionWei = ethers.parseEther(newMinContribution);

      const tx = await factoryContract.createCampaign(
        newTitle,
        targetWei,
        deadlineTimestamp,
        minContributionWei
      );
      await tx.wait();

      alert("Campaign created successfully!");
      const updated = await factoryContract.getDeployedCampaigns();
      setCampaigns(updated);

      // Clear inputs
      setNewTitle("");
      setNewTarget("");
      setNewDeadline("");
      setNewMinContribution("");

    } catch (err) {
      console.error("Create campaign error:", err);
      alert("Failed to create campaign. Check console for details.");
    }
  };

  // Contribute
  const handleContribution = async () => {
    if (!amount || !campaignContract) return alert("Enter amount and select campaign!");
    try {
      const tx = await campaignContract.contribute({ value: ethers.parseEther(amount) });
      await tx.wait();
      alert("Contribution successful!");
      handleSelectCampaign(selectedCampaign); // refresh stats
      setAmount("");
    } catch (err) {
      console.error("Contribution error:", err);
      alert("Contribution failed.");
    }
  };

  // Create Spending Request
  const handleCreateRequest = async () => {
    if (!description || !recipient || !value) return alert("Fill all fields");
    try {
      const tx = await campaignContract.createRequest(description, recipient, ethers.parseEther(value));
      await tx.wait();
      alert("Request created!");
      setDescription(""); setRecipient(""); setValue("");
    } catch (err) {
      console.error("Request creation error:", err);
      alert("Request creation failed.");
    }
  };

  // Vote on Request
  const handleVote = async () => {
    if (!requestId) return alert("Enter request ID");
    try {
      const tx = await campaignContract.voteRequest(requestId);
      await tx.wait();
      alert("Voted successfully!");
      setRequestId("");
    } catch (err) {
      console.error("Vote error:", err);
      alert("Voting failed.");
    }
  };

  // Make Payment
  const handlePayment = async () => {
    if (!requestId) return alert("Enter request ID");
    try {
      const tx = await campaignContract.makePayment(requestId);
      await tx.wait();
      alert("Payment executed!");
      setRequestId("");
    } catch (err) {
      console.error("Payment error:", err);
      alert("Payment failed.");
    }
  };

  // Refund
  const handleRefund = async () => {
    try {
      const tx = await campaignContract.refund();
      await tx.wait();
      alert("Refund successful!");
    } catch (err) {
      console.error("Refund error:", err);
      alert("Refund failed.");
    }
  };

  return (
    <>
      <Header />
      <div className="campaign-container">
        {/* Create New Campaign */}
        <div className="campaign-creation">
          <h2>Create New Campaign</h2>
          <input
            placeholder="Campaign Title"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />
          <input
            placeholder="Target in ETH"
            value={newTarget}
            onChange={(e) => setNewTarget(e.target.value)}
          />
          <input
            type="date"
            placeholder="Deadline"
            value={newDeadline}
            onChange={(e) => setNewDeadline(e.target.value)}
          />
          <input
            placeholder="Minimum Contribution in ETH"
            value={newMinContribution}
            onChange={(e) => setNewMinContribution(e.target.value)}
          />
          <button onClick={handleCreateCampaign}>Create Campaign</button>
        </div>

        {/* Deployed Campaigns */}
        <div className="campaign-list">
          <h2>Deployed Campaigns</h2>
          {campaigns.map((addr, idx) => (
            <button key={idx} onClick={() => handleSelectCampaign(addr)}>
              {addr}
            </button>
          ))}
        </div>

        {/* Selected Campaign Info */}
        {selectedCampaign && (
          <div className="campaign-info">
            <h3>Campaign: {campaignInfo.title}</h3>
            <p><strong>Connected Wallet:</strong> {account}</p>
            <p><strong>Balance:</strong> {campaignInfo.balance} ETH</p>
            <p><strong>Target:</strong> {campaignInfo.target} ETH</p>
            <p><strong>Raised:</strong> {campaignInfo.raised} ETH</p>
            <p><strong>Deadline:</strong> {campaignInfo.deadline}</p>

            {/* Contribution */}
            <input
              placeholder="Amount in ETH"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
            <button onClick={handleContribution}>Contribute</button>

            {/* Create Request */}
            <input
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            <input
              placeholder="Recipient"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
            />
            <input
              placeholder="Value in ETH"
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />
            <button onClick={handleCreateRequest}>Create Request</button>

            {/* Voting */}
            <input
              placeholder="Request ID"
              value={requestId}
              onChange={(e) => setRequestId(e.target.value)}
            />
            <button onClick={handleVote}>Vote</button>

            {/* Payment */}
            <button onClick={handlePayment}>Make Payment</button>

            {/* Refund */}
            <button onClick={handleRefund}>Request Refund</button>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}

export default Campaign;
