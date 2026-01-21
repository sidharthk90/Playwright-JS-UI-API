# Playwright JS Automation Framework (UI + API) — POM + POManager + Allure Reports

A portfolio-grade **Playwright automation framework built using JavaScript**, covering both **UI** and **API** testing with clean architecture and scalable design patterns.

This repository demonstrates **framework building capability** using:
- **Page Object Model (POM)**
- **Page Object Manager (POManager)**
- **API Fixture + Service Layer**
- **Allure Reporting**
- Clean separation of UI and API suites

---

## 🚀 Tech Stack

- Playwright Test
- JavaScript (Node.js)
- Allure Reports
- @faker-js/faker (negative API test data)

---

## 🎯 Applications Under Test

### UI Automation
- **OrangeHRM Demo**
  - https://opensource-demo.orangehrmlive.com/

### API Automation
- **PokéAPI**
  - https://pokeapi.co/

---

## 📌 Key Framework Highlights

### UI Framework
- POM based page classes (`pages/`)
- POManager (`managers/POManager.js`) to avoid direct page imports in tests
- Clean test flow with readable assertions and reusable actions

### API Framework
- API context created via fixture (`fixtures/pokeApiFixture.js`)
- Service layer wrapper (`services/pokemonService.js`) to centralize endpoints
- Positive + negative API validations with clean assertions

### Reporting
- Playwright HTML report
- Allure report (portfolio-ready execution dashboard)

---

## 🛠️ Setup & Installation

### 1) Install dependencies
```bash
npm install
```

### 2) Install Playwright browsers
```bash
npx playwright install
```

---

## ▶️ Running Tests

### Run all tests (UI + API)
```bash
npx playwright test --workers=1
```

### Run only UI tests
```bash
npx playwright test tests/ui --workers=1 --project=chromium
```

### Run only API tests
```bash
npx playwright test tests/api --workers=1
```

---

## 📊 Reports

### Playwright HTML Report
After execution:
```bash
npx playwright show-report
```

---

## 🧾 Allure Reports

### 1) Install Allure dependencies
```bash
npm i -D allure-playwright allure-commandline
```

### 2) Run Test + Generate + Open Allure Report
```bash
npm run test:allure
```

Or manually:
```bash
npx playwright test --workers=1
npx allure generate ./allure-results --clean -o ./allure-report
npx allure open ./allure-report
```

---

## ✅ Test Coverage Snapshot

### UI Tests (OrangeHRM)
- Validate navigation to PIM screen
- Validate Add Employee flow
- Validate Logout flow

### API Tests (PokéAPI)
- Validate Pikachu API response (name, id, height, abilities)
- Validate Pokémon type data for a random Pokémon (1–151)
- Validate invalid Pokémon name returns 404 (negative test)

---

## 👤 Author

**Sidharth Khurana**
