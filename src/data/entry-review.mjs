// Manual review dates are separate from the travel season. Node and Astro share this module.
export const entryReview = {
  checked: '2026-12-23',
  nextReview: '2027-01-15',
  expires: { tourism: '2028-12-31', visaFees: '2027-12-31', biometrics: '2027-12-31' },
};

export function checkPolicy(policy, today = new Date().toISOString().slice(0, 10)) {
  const warnings = [];
  const errors = [];
  if (today >= policy.nextReview) warnings.push('Entry guidance due for review: ' + policy.nextReview);
  for (const [name, date] of Object.entries(policy.expires)) {
    const days = (Date.parse(date) - Date.parse(today)) / 86400000;
    if (!Number.isFinite(days)) errors.push('Invalid expiry: ' + name);
    else if (days < 0) errors.push(name + ' expired ' + date + '. Verify official notices before publishing.');
    else if (days <= 60) warnings.push(name + ' expires ' + date);
  }
  return { warnings, errors };
}
