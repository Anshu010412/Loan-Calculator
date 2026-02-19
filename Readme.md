
Loan EMI Calculator
===================

A small, single-page web app to calculate monthly loan EMIs. Built with plain HTML, CSS and JavaScript.

How to use
- Open [index.html](index.html) in your browser.
- Enter the Loan Amount (₹), Interest Rate (% per year) and Loan Tenure (years).
- Click "Calculate EMI" — the monthly EMI is shown on the page.

Files
- [index.html](index.html) — UI and structure
- [script.js](script.js) — EMI calculation logic (`calculateEMI()`)
- [style.css](style.css) — styles
- [Readme.md](Readme.md) — project documentation

Implementation note
- EMI formula: monthlyRate = annualRate/12/100; n = years*12; EMI = P * r * (1+r)^n / ((1+r)^n - 1);
