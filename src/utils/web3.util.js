const { Web3 } = require("web3");
const { isAddress } = require("web3-validator");

const environment = process.env;
const {
  PAYMENT_MODE,
  CONTRACT_ADDRESS: contractAddress,
  CONTRACT_ABI,
} = environment;
const contractAbi = JSON.parse(CONTRACT_ABI);

function web3_helper_creator(url) {
  const web3 = new Web3(url);

  const get_account_balance = async function (address) {
    try {
      const balance = await web3.eth.getBalance(address);

      const eth_balance = web3.utils.fromWei(balance, "ether");

      return {
        status: true,
        message: "",
        data: {
          coin_balance: eth_balance,
        },
      };
    } catch (err) {
      return {
        status: false,
        message: err.message,
        data: null,
      };
    }
  };

  const isValidAccountAddress = (address) => {
    if (!isAddress(address)) {
      return {
        status: false,
        message: "Invalid Ethereum address",
        data: null,
      };
    }

    return {
      status: true,
      message: "Valid address",
      data: {
        address,
      },
    };
  };

  const create_account = function () {
    const new_account = web3.eth.accounts.create();

    return {
      status: true,
      message: "",
      data: {
        privateKey: new_account.privateKey,
        address: new_account.address,
      },
    };
  };

  const get_custom_token_balance = async function (accountAddress) {
    try {
      const contract = new web3.eth.Contract(contractAbi, contractAddress);

      const balance = await contract.methods.balanceOf(accountAddress).call();
      const decimals = await contract.methods.decimals().call();

      const formattedBalance = web3.utils.fromWei(balance, "ether");

      return {
        status: true,
        message: "",
        data: {
          token_balance: formattedBalance,
        },
      };
    } catch (err) {
      return {
        status: false,
        message: err.message,
        data: null,
      };
    }
  };

  const get_token_details = async function (accountAddress) {
    try {
      const contract = new web3.eth.Contract(contractAbi, contractAddress);

      // Run all calls in parallel ⚡
      const [balance, totalSupply, decimals, symbol] = await Promise.all([
        contract.methods.balanceOf(accountAddress).call(),
        contract.methods.totalSupply().call(),
        contract.methods.decimals().call(),
        contract.methods.symbol().call(),
      ]);

      const divisor = Math.pow(10, Number(decimals));

      return {
        status: true,
        message: "",
        data: {
          balance: Number(balance) / divisor,
          totalSupply: Number(totalSupply) / divisor,
          symbol,
          decimals: Number(decimals),
        },
      };
    } catch (err) {
      return {
        status: false,
        message: err.message,
        data: null,
      };
    }
  };

  return {
    get_account_balance,
    create_account,
    get_custom_token_balance,
    get_token_details,
  };
}

if (PAYMENT_MODE == "live") {
  // live
  bnb_rpc_url = "https://bsc-dataseed.binance.org/";
  const web3_helper = web3_helper_creator(bnb_rpc_url);
  module.exports = { web3_helper };
} else {
  // testnet
  bnb_rpc_url = "https://data-seed-prebsc-1-s1.binance.org:8545/";
  const web3_helper = web3_helper_creator(bnb_rpc_url);
  module.exports = { web3_helper };
}
