# 🧪 TestCafe E-commerce Automation Project

This project is an end-to-end UI test automation framework built using TestCafe for an e-commerce web application.

## 🌐 Tested Website

**Demo Web Shop**
https://demowebshop.tricentis.com/

## 🚀 Features Covered

* 🔐 User Login Testing
* 📝 User Registration Testing
* 🛒 Add to Cart Functionality

## 🛠️ Tech Stack

* TestCafe (JavaScript)
* Node.js

## 📂 Project Structure

```id="s0p4u8"
testcafe-ecommerce-project
│
├── tests/
│   ├── login.test.js
│   ├── register.test.js
│   ├── cart.test.js
│
├── pages/
│   ├── LoginPage.js
│   ├── RegisterPage.js
│   ├── CartPage.js
│
├── utils/
│   └── testData.js
│
└── package.json
```

## ⚙️ Setup & Installation

Install dependencies:

```bash id="p1w8zg"
npm install
```

Install TestCafe (if not installed):

```bash id="q4y7bn"
npm install --save-dev testcafe
```

## ▶️ How to Run Tests

```bash id="4l6o9f"
npx testcafe chrome tests
```

## 📊 Generate HTML Report

```bash id="m8z2c1"
npx testcafe chrome tests --reporter html:report.html
```

## 📸 Test Report

The HTML report includes:

* Total number of tests
* Passed / Failed status
* Execution time
* Browser details

👉 Open report:

```id="d2k9q3"
report.html
```

## 📈 Results Summary

* ✅ Total Tests: 3
* ✅ Passed: 3
* ❌ Failed: 0

## 🎯 Key Learnings

* Implemented Page Object Model (POM)
* Automated real-world user scenarios
* Structured reusable test framework
* Generated HTML reports

## 💼 Use Case

This project was developed for QA internship preparation to demonstrate practical automation testing skills using TestCafe.

---

🔥 Successfully automated core e-commerce workflows with 100% pass rate
