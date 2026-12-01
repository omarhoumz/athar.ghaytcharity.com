# Pre-release checklist

Everything here must be done before `athar.ghaytcharity.com` points at the new site.
Tick items as they land; add the commit or date.

## Content (needs the association)

- [ ] **Bank details.** Account number, bank name and bank code are placeholders
      (`[رقم الحساب البنكي الكامل]`, `[اسم البنك]`, `[حسب المتوفر]`) in
      `src/feature/home/sections/donate.jsx`. Every "تبرع" button leads here.
- [ ] **Phone number.** `+21251515324` has 8 digits after +212; Moroccan numbers have 9,
      so the `tel:` link fails. Fix in `src/components/layout/footer.jsx`.
- [ ] **Email.** `contact@ghayt.org` is on a different domain than the site. Confirm it
      receives mail. Same file.
- [ ] **Donate-section buttons.** "أرغب في دعم الحملة إعلاميا" and "أريد المساهمة بوسيلة
      أخرى" scroll to the contact details for now. Decide where each should go (e.g. a
      WhatsApp chat with a prefilled message once the phone number is right).
- [x] **Campaign amount.** Goal 145,000 MAD, 90,000 raised (2026-12-01). Keep
      `src/data/campaign.js` current until launch.

## Launch

- [ ] Merge `staging` into `main` (production deploy on Cloudflare Workers).
- [ ] Cloudflare: Worker → Settings → Domains & Routes → add `athar.ghaytcharity.com`.
- [ ] Check `robots.txt` on the domain: Cloudflare's managed robots.txt may replace or
      prepend to ours (Security → Bots).
- [ ] Smoke tests against the live domain:
      `BASE_URL=https://athar.ghaytcharity.com yarn test`
- [ ] Delete the Netlify site `athar-ghaytcharity` and remove `netlify.toml`.
- [ ] Disconnect the Vercel project so pushes stop building there.

## Improvements from the 2026-12-01 audit (not blocking; ranked by likely impact)

- [ ] **Donation confirmation.** A donor can't tell the association they gave, and the
      association can't thank them or update the progress bar. Add "send your transfer
      receipt on WhatsApp" once the phone number is fixed. Needs: the number.
- [ ] **Trust signals.** Legal status and registration/authorisation number of the
      association, who runs it, and a promise to report back (photos of the drilling,
      spending). Needs: the facts.
- [ ] **What an amount achieves.** "X MAD = …" (drilling per metre, pump, solar).
      Needs: the real cost breakdown.
- [ ] **Card or online payment.** Bank transfer only is high friction, especially from
      abroad. Needs: a decision and a payment account.
- [ ] **International transfer fields** (IBAN, SWIFT) for diaspora donors.
- [ ] **Progress freshness.** Show the date the total was last updated, and the number
      of donors if known.
- [ ] **Deadline or drilling date** to give a reason to give now.
- [ ] **Measurement.** Enable Cloudflare Web Analytics (Worker → Metrics, no cookies)
      to see visits, share clicks and copy clicks.
- [ ] **Video transcript** below the player (accessibility, search). Subtitles exist in
      `athar-videos/site-cut/narrated/subtitles.ar.srt`.
- [ ] **Unused JS (~47 KB).** Replace the Headless UI dialog with a native `<dialog>`.
