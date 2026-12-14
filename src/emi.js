/**
 * Calculates EMI using the reducing-balance method.
 * @param {number} principal Loan amount
 * @param {number} annualRate Annual interest rate in percent
 * @param {number} months Tenure in months
 */
export function calculateEMI(principal, annualRate, months) {
  if (![principal, annualRate, months].every(Number.isFinite)) {
    throw new TypeError("All EMI inputs must be finite numbers.");
  }
  if (principal <= 0 || annualRate < 0 || months <= 0) {
    throw new RangeError("Principal and tenure must be positive; rate cannot be negative.");
  }

  const monthlyRate = annualRate / 12 / 100;
  const emi = monthlyRate === 0
    ? principal / months
    : (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1);

  const totalPayment = emi * months;
  return {
    emi,
    totalPayment,
    totalInterest: totalPayment - principal
  };
}