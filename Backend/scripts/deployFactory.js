const hre = require("hardhat");

async function main() {
  // Get the contract factory
  const Factory = await hre.ethers.getContractFactory("CampaignFactory");

  // Deploy the contract
  const factory = await Factory.deploy(); // just await the deployment
  await factory.waitForDeployment();      // v6 syntax

  console.log("CampaignFactory deployed to:", factory.target);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
