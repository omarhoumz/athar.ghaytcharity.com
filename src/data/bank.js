// PRE-RELEASE: real values from the association. null renders a translated
// "coming soon" and gets no copy button. Key order is display order.
// tests/bank.spec.js checks the IBAN checksum and formats once values are set.
export const bank = {
  name: 'جمعية غيث للأعمال الاجتماعية',
  account: null, // RIB, 24 digits
  bank: null,
  code: null,
  iban: null, // MA + 2 check digits + the 24-digit RIB
  swift: null,
  reference: 'حفر بئر',
}
