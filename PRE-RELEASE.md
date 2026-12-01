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
- [ ] **Campaign amount.** The page asks for 300,000 MAD for one well
      (`src/feature/home/sections/project.jsx`). Confirm the figure.

## Launch

- [ ] Merge `staging` into `main` (production deploy on Cloudflare Workers).
- [ ] Cloudflare: Worker → Settings → Domains & Routes → add `athar.ghaytcharity.com`.
- [ ] Check `robots.txt` on the domain: Cloudflare's managed robots.txt may replace or
      prepend to ours (Security → Bots).
- [ ] Smoke tests against the live domain:
      `BASE_URL=https://athar.ghaytcharity.com yarn test`
- [ ] Delete the Netlify site `athar-ghaytcharity` and remove `netlify.toml`.
- [ ] Disconnect the Vercel project so pushes stop building there.
