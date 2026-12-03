# Cypress UI Automation – SauceDemo

This project was developed as part of the EPAM QA Automation specialization. It focuses on end-to-end UI test automation using Cypress and JavaScript.

The test suite covers four scenarios on the SauceDemo e-commerce application:

- Successful login with valid credentials.
- Login with invalid credentials.
- Login with a locked-out user.
- Removing a product from the shopping cart.

### Technologies and Tools

- JavaScript
- Cypress
- Bun
- Git and GitHub

### Test Configuration

- Cross-browser testing with Google Chrome, Mozilla Firefox, and Microsoft Edge.
- Headless execution through Cypress CLI.
- Base URL configuration.
- Automated UI assertions and element interactions.

### Installation

Clone the repository
Navigate to the project directory
Install dependencies

### How to Run Tests

Open Cypress Test Runner:

```bash
bunx cypress open
```

Run tests in headless mode:

```bash
bunx cypress run
```

Run tests in specific browsers:

```bash
bunx cypress run --browser chrome
bunx cypress run --browser firefox
bunx cypress run --browser edge
```