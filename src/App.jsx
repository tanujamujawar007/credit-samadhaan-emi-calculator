import React from "react";
import { useMemo, useState } from "react";
import { calculateEMI } from "./emi.js";

const initialValues = { amount: "500000", rate: "10", tenure: "60" };

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
});

function validate(values) {
  const errors = {};
  const amount = Number(values.amount);
  const rate = Number(values.rate);
  const tenure = Number(values.tenure);

  if (values.amount.trim() === "") errors.amount = "Please enter a loan amount.";
  else if (!Number.isFinite(amount) || amount < 1000 || amount > 100000000)
    errors.amount = "Enter an amount between ₹1,000 and ₹10 crore.";

  if (values.rate.trim() === "") errors.rate = "Please enter an interest rate.";
  else if (!Number.isFinite(rate) || rate < 0 || rate > 50)
    errors.rate = "Enter an annual rate between 0% and 50%.";

  if (values.tenure.trim() === "") errors.tenure = "Please enter the loan tenure.";
  else if (!Number.isInteger(tenure) || tenure < 1 || tenure > 360)
    errors.tenure = "Enter a whole number between 1 and 360 months.";

  return errors;
}

function Field({ id, label, value, onChange, suffix, prefix, error, min, max, step = "any" }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className={`input-wrap ${error ? "input-error" : ""}`}>
        {prefix && <span className="input-affix">{prefix}</span>}
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
        />
        {suffix && <span className="input-affix">{suffix}</span>}
      </div>
      {error && <p className="error-message" id={`${id}-error`} role="alert">{error}</p>}
    </div>
  );
}

export default function App() {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState(false);

  const errors = useMemo(() => validate(values), [values]);
  const hasErrors = Object.keys(errors).length > 0;

  const result = useMemo(() => {
    if (hasErrors) return null;
    try {
      return calculateEMI(Number(values.amount), Number(values.rate), Number(values.tenure));
    } catch {
      return null;
    }
  }, [values, hasErrors]);

  const principal = Number(values.amount);
  const principalShare = result ? (principal / result.totalPayment) * 100 : 0;
  const interestShare = result ? (result.totalInterest / result.totalPayment) * 100 : 0;

  function updateField(name, value) {
    setValues((current) => ({ ...current, [name]: value }));
  }

  function resetCalculator() {
    setValues({ amount: "", rate: "", tenure: "" });
    setTouched(true);
  }

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Credit Samadhaan EMI calculator home">
          <span className="brand-mark">CS</span>
          <span>Credit <strong>Samadhaan</strong></span>
        </a>
        <span className="header-tag">LOAN PLANNING TOOL</span>
      </header>

      <section className="intro">
        <p className="eyebrow">PLAN YOUR BORROWING</p>
        <h1>Loan EMI Calculator</h1>
        <p className="intro-copy">Know your monthly instalment and understand the total cost of your loan before you commit.</p>
      </section>

      <section className="calculator" aria-label="Loan EMI calculator">
        <div className="form-panel">
          <div className="panel-heading">
            <div>
              <p className="section-kicker">YOUR LOAN DETAILS</p>
              <h2>Enter loan information</h2>
            </div>
            <span className="step-indicator">01 / 02</span>
          </div>

          <div className="fields">
            <Field
              id="amount" label="Loan amount" prefix="₹" min="1000" max="100000000"
              value={values.amount} onChange={(v) => updateField("amount", v)}
              error={touched ? errors.amount : ""}
            />
            <Field
              id="rate" label="Annual interest rate" suffix="%" min="0" max="50"
              value={values.rate} onChange={(v) => updateField("rate", v)}
              error={touched ? errors.rate : ""}
            />
            <Field
              id="tenure" label="Loan tenure" suffix="Months" min="1" max="360" step="1"
              value={values.tenure} onChange={(v) => updateField("tenure", v)}
              error={touched ? errors.tenure : ""}
            />
          </div>

          <div className="form-actions">
            <button className="primary-button" type="button" onClick={() => setTouched(true)}>
              Calculate EMI <span aria-hidden="true">→</span>
            </button>
            <button className="reset-button" type="button" onClick={resetCalculator}>Reset</button>
          </div>
          {touched && hasErrors && (
            <p className="form-note" role="status">Please correct the highlighted fields to view your estimate.</p>
          )}
          <p className="helper-note">Enter tenure in months. For example, 5 years = 60 months.</p>
        </div>

        <div className="result-panel" aria-live="polite">
          <div className="result-heading">
            <div>
              <p className="section-kicker light-kicker">YOUR ESTIMATE</p>
              <h2>Repayment summary</h2>
            </div>
            <span className="result-icon" aria-hidden="true">₹</span>
          </div>

          {result ? (
            <>
              <div className="emi-highlight">
                <p>Monthly EMI</p>
                <strong>{currency.format(result.emi)}</strong>
                <span>For {Number(values.tenure)} monthly instalments</span>
              </div>

              <div className="summary-list">
                <div className="summary-row">
                  <span><i className="dot principal-dot" /> Principal amount</span>
                  <strong>{currency.format(principal)}</strong>
                </div>
                <div className="summary-row">
                  <span><i className="dot interest-dot" /> Total interest</span>
                  <strong>{currency.format(result.totalInterest)}</strong>
                </div>
                <div className="summary-row total-row">
                  <span>Total payment</span>
                  <strong>{currency.format(result.totalPayment)}</strong>
                </div>
              </div>

              <div className="breakdown">
                <div className="breakdown-bar" role="img" aria-label={`Principal ${principalShare.toFixed(1)} percent, interest ${interestShare.toFixed(1)} percent`}>
                  <span className="principal-bar" style={{ width: `${principalShare}%` }} />
                  <span className="interest-bar" style={{ width: `${interestShare}%` }} />
                </div>
                <div className="breakdown-labels">
                  <span>Principal <b>{principalShare.toFixed(1)}%</b></span>
                  <span>Interest <b>{interestShare.toFixed(1)}%</b></span>
                </div>
              </div>
            </>
          ) : (
            <div className="empty-result">
              <div className="empty-icon">↗</div>
              <h3>Your EMI breakdown will appear here</h3>
              <p>Enter valid loan details to see your monthly EMI, total interest and total repayment.</p>
            </div>
          )}
          <p className="disclaimer">This is an estimate based on a fixed annual interest rate and monthly reducing balance. Actual lender terms may vary.</p>
        </div>
      </section>

      <footer className="footer">
        <span>Built with React</span>
        <span>Simple. Clear. Informed borrowing.</span>
      </footer>
    </main>
  );
}