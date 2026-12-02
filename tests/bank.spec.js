import { expect, test } from '@playwright/test'
import { bank } from '../src/data/bank.js'

// A typo in the bank details sends donations nowhere, and nothing else on the
// site would notice. Each check runs once its value is filled in.
const digits = (s) => s.replace(/\s/g, '')

// ISO 13616: move the first 4 chars to the end, letters to numbers, mod 97 = 1
function ibanIsValid(iban) {
  const s = digits(iban).toUpperCase()
  const moved = (s.slice(4) + s.slice(0, 4)).replace(/[A-Z]/g, (c) =>
    String(c.charCodeAt(0) - 55),
  )
  let rest = 0
  for (const d of moved) rest = (rest * 10 + Number(d)) % 97
  return rest === 1
}

test('IBAN checksum is valid and Moroccan', () => {
  test.skip(!bank.iban, 'IBAN not set yet')
  expect(digits(bank.iban)).toMatch(/^MA\d{26}$/)
  expect(ibanIsValid(bank.iban)).toBe(true)
})

test('account number is a 24-digit RIB matching the IBAN', () => {
  test.skip(!bank.account, 'account not set yet')
  expect(digits(bank.account)).toMatch(/^\d{24}$/)
  if (bank.iban) expect(digits(bank.iban).slice(4)).toBe(digits(bank.account))
})

test('SWIFT/BIC is 8 or 11 characters for a Moroccan bank', () => {
  test.skip(!bank.swift, 'SWIFT not set yet')
  expect(bank.swift).toMatch(/^[A-Z]{4}MA[A-Z0-9]{2}([A-Z0-9]{3})?$/)
})

test('checksum check itself rejects a one-digit typo', () => {
  // Example IBAN with a valid checksum, then the same with one digit changed
  const good = 'MA64 0115 1900 0001 2050 0053 4921'
  expect(ibanIsValid(good)).toBe(true)
  expect(ibanIsValid(good.replace('4921', '4922'))).toBe(false)
})
