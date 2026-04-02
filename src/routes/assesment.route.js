const express = require("express");
const router = express.Router();
const { web3_helper } = require("../utils/web3.util");
const { isAddress } = require("web3-validator");

const environment = process.env;
const {
  PAYMENT_MODE,
  CONTRACT_ADDRESS: contractAddress,
  CONTRACT_ABI,
} = environment;
const contractAbi = JSON.parse(CONTRACT_ABI);

// Test route
router.get("/", (req, res, next) => {
  res.send("Test route for assessment");
});

// Get the Binance BNB balance
router.get("/account/:address", async (req, res) => {
  try {
    const address = req.params.address;
    if (!address) {
      return res.status(400).json({
        status: false,
        message: "Aaccount Address are required",
      });
    }
    if (!isAddress(address)) {
      return res.status(400).json({
        status: false,
        message: "Account Address is invalid",
      });
    }

    const api_response = await web3_helper.get_account_balance(address);
    console.log(api_response);

    if (api_response.status === true) {
      const account_bal = api_response.data.coin_balance;

      return res.json({
        account: address,
        balance: account_bal,
      });
    } else {
      return res.json({
        status: false,
        message: api_response.message,
      });
    }
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      status: false,
      message: err.message,
    });
  }
});

// Create the new account
router.get("/create-account", (req, res) => {
  try {
    const api_response = web3_helper.create_account();

    return res.json(api_response);
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      status: false,
      message: err.message,
    });
  }
});

// Get the contract details
router.get("/contract-details", async (req, res) => {
  const response = {
    chainName: "Binance Testnet",
    contractAddress: contractAddress,
    // contractAbi: contractAbi,
    explorerURL: `https://testnet.bscscan.com/address/${contractAddress}#readContract`,
  };
  return res.json(response);
});

// Get the token balance
router.get("/token-balance/:accountAddress", async (req, res) => {
  try {
    const accountAddress = req.params.accountAddress;

    if (!accountAddress) {
      return res.status(400).json({
        status: false,
        message: "Account Address is required",
      });
    }

    if (!isAddress(accountAddress)) {
      return res.status(400).json({
        status: false,
        message: "Aaccount Address is invalid",
      });
    }

    const api_response =
      await web3_helper.get_custom_token_balance(accountAddress);

    if (api_response.status) {
      return res.json({
        status: true,
        message: "Token balance fetched successfully",
        data: {
          ...api_response.data,
          public_link: `https://testnet.bscscan.com/token/${contractAddress}?a=${accountAddress}`,
        },
      });
    } else {
      return res.status(400).json(api_response);
    }
  } catch (err) {
    console.error("Token balance error:", err);

    return res.status(500).json({
      status: false,
      message: err.message || "Internal server error",
    });
  }
});

// Get the token details with user balance
router.get("/token-details/:accountAddress", async (req, res) => {
  try {
    const accountAddress = req.params.accountAddress;

    if (!isAddress(accountAddress)) {
      return res.status(400).json({
        status: false,
        message: "Invalid account address",
      });
    }

    const api_response = await web3_helper.get_token_details(accountAddress);

    if (api_response.status) {
      return res.json({
        status: true,
        message: "Token details fetched successfully",
        data: {
          ...api_response.data,
          public_link: `https://testnet.bscscan.com/token/${contractAddress}?a=${accountAddress}`,
        },
      });
    } else {
      return res.status(400).json(api_response);
    }
  } catch (err) {
    console.error("Token details error:", err);

    return res.status(500).json({
      status: false,
      message: err.message || "Internal server error",
    });
  }
});

module.exports = router;
