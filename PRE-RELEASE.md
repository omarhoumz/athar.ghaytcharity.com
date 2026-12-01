# Pre-release checklist

Everything under "Content" and "Launch" must be done before `athar.ghaytcharity.com`
points at the new site. Tick items as they land; add the commit or date.

## Content (needs the association)

- [ ] **Bank details.** Account number, bank name, bank code, IBAN and SWIFT/BIC are
      `null` (shown as "coming soon", no copy button) in the `bank` object of
      `src/feature/home/sections/donate.jsx`. Every "donate" button leads here.
      _IBAN and SWIFT rows added 2026-12-01; values pending._
- [ ] **Phone number.** `+21251515324` has 8 digits after +212; Moroccan numbers have 9,
      so the `tel:` link fails. Fix `phone` in `src/data/contact.js`.
- [ ] **WhatsApp number for receipts.** Set `whatsapp` in `src/data/contact.js`
      (international form, no "+"). That turns on the "send your transfer receipt on
      WhatsApp" button under the bank details, in all three languages.
- [ ] **Email.** `contact@ghayt.org` is on a different domain than the site. Confirm it
      receives mail (`src/data/contact.js`).
- [ ] **Donate-section buttons.** "أرغب في دعم الحملة إعلاميا" and "أريد المساهمة بوسيلة
      أخرى" scroll to the contact details for now. Decide where each should go (e.g. a
      WhatsApp chat with a prefilled message once the number is right).
- [ ] **About page facts** (`/about/`, `src/feature/about/index.jsx`): legal status,
      registration number, founding date, registered office, team (names, roles,
      photos), past projects. Empty fields show "coming soon".
- [ ] **Cost gap.** The listed costs add up to 116,000–118,000 MAD (drilling 91,000,
      pump 5,000–7,000, pipes and equipment 20,000) against a goal of 145,000. Say what
      covers the remaining ~27,000–29,000 (transport, contingency, fees…) so the cost
      section can show it; it currently shows no total.
- [ ] **Translation review.** English and French were drafted by Claude: page text in
      `src/i18n/messages/en.js` and `fr.js`, video subtitles in
      `athar-videos/site-cut/narrated/build.py` (`EN`, `FR`). A fluent reader should check
      both before launch.
- [x] **Campaign amount.** Goal 145,000 MAD, 90,000 raised (2026-12-01). Keep
      `raised` and `updated` in `src/data/campaign.js` current; the countdown to
      `deadline` (25 Dec) updates by itself.

## Launch

- [ ] Merge `staging` into `main` (production deploy on Cloudflare Workers).
- [ ] Cloudflare: Worker → Settings → Domains & Routes → add `athar.ghaytcharity.com`.
- [ ] Check `robots.txt` on the domain: Cloudflare's managed robots.txt may replace or
      prepend to ours (Security → Bots).
- [ ] Smoke tests against the live domain:
      `BASE_URL=https://athar.ghaytcharity.com yarn test`
- [ ] Delete the Netlify site `athar-ghaytcharity` and remove `netlify.toml`.
- [ ] Disconnect the Vercel project so pushes stop building there.
- [ ] Enable Cloudflare Web Analytics (visits, referrers, countries, devices, page
      speed; no cookies). Click tracking is deferred.

## Improvements from the 2026-12-01 audit

- [x] **Donation confirmation.** WhatsApp receipt button built, hidden until the
      number is set (see Content). 2026-12-01
- [x] **Trust signals.** Separate About page with legal status, team and past
      projects; facts pending (see Content). 2026-12-01
- [x] **What an amount achieves.** Cost section with an isometric well diagram and
      "350 MAD = one metre of drilling". 2026-12-01
- [ ] **Card or online payment.** Deferred (tight timeline).
- [x] **International transfer fields** (IBAN, SWIFT) added; values pending. 2026-12-01
- [x] **Progress freshness.** "Last updated 29 Nov" and a many-donors hint (no count,
      by decision). 2026-12-01
- [x] **Deadline.** 25 December with a days-left count in the hero, donate section,
      share text, page description and video end card. 2026-12-01
- [ ] **Click tracking.** Deferred; Cloudflare Web Analytics first (see Launch).
- [ ] **Video transcript** below the player (accessibility, search). Subtitles exist in
      `athar-videos/site-cut/narrated/subtitles.{ar,en,fr}.srt`.
- [x] **Unused JS.** Headless UI replaced by a native `<dialog>`; Lighthouse finds no
      unused CSS. The remaining ~37 KB "unused" estimate is mostly the two languages a
      page doesn't show (~10 KB gzipped); not worth splitting. 2026-12-01
