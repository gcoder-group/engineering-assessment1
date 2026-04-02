# 🚀 Web3 Engineering Assessment – Token API

## 📌 Overview

This project is a backend API built as part of a Web3 engineering assessment.
It interacts with a deployed smart contract on Binance Testnet to fetch real-time blockchain data.

---

## 🧠 Features

* ✅ Create new wallet accounts
* ✅ Fetch native BNB balance
* ✅ Fetch token balance (BEP-20)
* ✅ Fetch token details:

  * Balance
  * Total Supply
  * Symbol
  * Decimals
* ✅ Public explorer links (BscScan)
* ✅ Input validation using web3-validator
* ✅ Clean modular architecture

---

## ⚙️ Tech Stack

* Node.js
* Express.js
* Web3.js (v4)
* web3-validator
* Binance Smart Chain (Testnet RPC)

---

## 📂 Project Structure

```id="pjf3n2"
src/
│── routes/        # API routes
│── utils/         # Web3 helper functions
│── config/        # Config files
│── index.js       # Entry point
```

---

## 🔗 API Endpoints

### 1️⃣ Create Account

```id="p9t2np"
POST /create-account
```
<img width="1427" height="947" alt="image" src="https://github.com/user-attachments/assets/e62ffa2e-4817-4451-b191-9b93c444a496" />


---

### 2️⃣ Get BNB Balance

```id="9h6p9z"
GET /account/:address
```
<img width="1426" height="972" alt="image" src="https://github.com/user-attachments/assets/36f6d494-2081-4902-8784-86f661408226" />


---

### 3️⃣ Get Token Balance

```id="qyx5tq"
GET /token-balance/:accountAddress
```
<img width="1442" height="965" alt="image" src="https://github.com/user-attachments/assets/56a7943d-1eee-479f-b899-647177ae8167" />

---

### 4️⃣ Get Token Details ⭐

```id="2x7n6o"
GET /token-details/:accountAddress
```
<img width="1432" height="983" alt="image" src="https://github.com/user-attachments/assets/04092c12-cecf-4c06-82ac-0c73c8c9ad67" />

---

### 5️⃣ Contract Info

```id="5v0c2q"
GET /contract-details
```
<img width="1443" height="923" alt="image" src="https://github.com/user-attachments/assets/6823475b-f66e-48b5-94ae-e17df235ae98" />

---

## 📬 Postman Collection

👉 A Postman collection is included in this repository for easy testing.

**Steps:**

1. Open Postman
2. Import the collection JSON file
3. Run APIs directly

---

## 🧪 Example Response

```json id="t1i9jq"
{
  "balance": "120.5",
  "totalSupply": "1000000",
  "symbol": "USDT",
  "decimals": 18
}
```

---

## ▶️ Getting Started

```bash id="8q8z9v"
git clone <repo-url>
cd <project-folder>
npm install
npm start
```

---

## 🌐 Explorer Links

* BSC Testnet Explorer used:
  https://testnet.bscscan.com

---

## 🎥 Demo

👉 YouTube video link : https://youtu.be/jt7zvurOO6I

---

## 📌 Assessment Notes

* Completed within the given timeframe
* Focused on clean and scalable backend design
* Implemented real blockchain interaction

---

## 🙌 Author

**Gourav Namdev**

---

## ⭐ Feedback

If you like this project, feel free to star ⭐ the repository!
