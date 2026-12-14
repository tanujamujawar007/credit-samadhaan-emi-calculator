# Loan EMI Calculator

A responsive Loan EMI Calculator built with React, JavaScript and CSS as a frontend technical assessment project.

## Features

- Loan amount, annual interest rate and tenure inputs.
- Input validation with clear inline error messages.
- Monthly EMI, total interest and total repayment calculation.
- Supports a zero-interest loan.
- Live calculation as valid input values change.
- Indian Rupee formatting.
- Principal-versus-interest visual breakdown.
- Reset action and responsive desktop/mobile layout.
- Accessible input labels, validation announcements and result updates.

## Tech stack

- React 18
- JavaScript (ES6+)
- Vite
- CSS

## Getting started

Requirements: Node.js 18 or later and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

Create a production build:

```bash
npm run build
npm run preview
```

## EMI formula

The calculator uses the reducing-balance EMI formula:

`EMI = P × R × (1 + R)^N / ((1 + R)^N - 1)`

Where:
- `P` is the principal loan amount.
- `R` is the monthly interest rate (`annual rate / 12 / 100`).
- `N` is the tenure in months.

For a 0% interest rate, EMI is calculated as `P / N` to avoid division by zero.

Total payment = EMI × number of months.  
Total interest = Total payment − principal.

## Validation rules

- Loan amount: ₹1,000 to ₹10,00,00,000.
- Annual interest rate: 0% to 50%.
- Tenure: whole number from 1 to 360 months.
- Empty, non-finite and out-of-range values are rejected.

These are application-level limits for this demo, not lender eligibility rules.

## Project structure

```text
src/
  App.jsx       React UI and input validation
  emi.js        Pure EMI calculation function
  main.jsx      React entry point
  styles.css    Responsive styling
index.html
package.json
```

## Assumptions

- Interest rate entered by the user is annual.
- Tenure is entered in months.
- Interest is fixed for the full tenure.
- EMI uses the monthly reducing-balance method.
- Results are estimates; actual lender calculations may vary due to fees, dates, rounding and loan terms.

## Author

Built as a React frontend assessment submission for Credit Samadhaan.
