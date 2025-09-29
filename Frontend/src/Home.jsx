import React from "react";
import Header from "./Header";
import './Home.css';
import Footer from "./Footer.jsx";

function Home() {
    return (
        <>
        <Header />
        <div className="home">
            <h3>Welcome to the Decentralised Crowd-Funding Platform — a secure and transparent way to bring ideas to life. </h3>
            <div className="home-content">  
            <div className="home-intro"> 
            <p>
             This platform empowers creators to launch fundraising campaigns 
             without relying on intermediaries, while supporters can directly
             contribute to projects they believe in. Powered by Ethereum smart
             contracts, every contribution is securely stored on the blockchain, ensuring:
            </p>
            <ul>
                <li>Transparency - All transactions are visible and verifiable on-chain.</li>
                <li>Trustless Funding - No middlemen, funds move only when conditions are met.</li>
                <li>Fair Protection - Contributors can claim refunds if targets aren’t achieved.</li>
                <li>Community Governance - Contributors vote on fund allocation requests.</li>
             </ul>
             <br />
             <p>Our purpose is simple: empower communities to fund what matters most, without intermediaries, hidden fees, or trust issues. By combining transparency, decentralisation, and community governance, we are building a fairer way to support ideas and innovations
             Join us in reshaping the future of crowdfunding — where innovation meets decentralisation. 🚀
            </p>
            </div>
            <img src="./1.png" alt="" />
            </div>
            <div className="functionality-section">
                <h3>How the Crowdfunding DApp Works</h3>
                <div className="functionality">
                    <ol>
                        <li>Create a Campaign 
                            <ul>
                                <li>Project owners (managers) can set a funding target and deadline.</li>
                                <li>Campaign details such as description, goals, and recipient wallet address are stored on-chain.</li>
                            </ul>
                        </li>
                        <li>Contribute to a Campaign
                            <ul>
                                <li>Supporters can browse active campaigns and contribute Ether directly from their wallets.</li>
                                <li>Minimum contribution rules ensure genuine participation.</li>
                                <li>All contributions are recorded on the blockchain for transparency.</li>
                            </ul>
                        </li>
                        <li>Track Campaign Progress
                            <ul>
                                <li>Real-time updates on total funds raised and number of contributors.</li>
                                <li>Both creators and contributors can view the raised amount, number of supporters, and remaining time.</li>
                            </ul>
                        </li>
                        <li>Request Fund Withdrawals
                            <ul>
                                <li>Once the funding target is met, project owners can create withdrawal requests for specific expenses.</li>
                                <li>Requests include details like amount, recipient address, and purpose.</li>
                            </ul>
                        </li>
                        <li>Community Voting
                            <ul>
                                <li>Contributors can vote to approve or reject withdrawal requests.</li>
                                <li>A request is approved only if it receives more than 50% of the contributors' votes.</li>
                            </ul>
                        </li>
                        <li>Finalizing Requests
                            <ul>
                                <li>Once approved, the project owner can finalize the request to transfer funds to the specified recipient.</li>
                                <li>All transactions are executed via Ethereum smart contracts, ensuring security and transparency.</li>
                            </ul>
                        </li>
                        <li>Refunds if Target Not Met
                            <ul>
                                <li>If a campaign fail to reach its funding target by the deadline, contributors can claim refunds.</li>
                                <li>Refunds are processed automatically through the smart contract.</li>
                            </ul>
                        </li>


                    </ol>

                </div>
            </div>
        </div>
        <Footer />
        </>
    );
}

export default Home;