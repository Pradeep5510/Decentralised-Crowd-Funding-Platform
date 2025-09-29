require("@nomicfoundation/hardhat-toolbox");

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: "0.8.20",
  networks: {
    localhost: {
      url: "http://127.0.0.1:8545"
    },
    // goerli: {
    //   url: "https://goerli.infura.io/v3/YOUR_INFURA_PROJECT_ID",
    //   accounts: ["0xYOUR_PRIVATE_KEY_32_BYTES"]
    // }
  }
};
