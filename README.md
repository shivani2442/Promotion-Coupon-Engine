# Promotion/Coupon Engine

A promotion and coupon management **web prototype** built with Next.js, React, and Firebase. Organizations can configure coupon rules, customize a coupon preview, import customer spreadsheets, and save coupons to Firebase Realtime Database.

## Web implementation

- Firebase email/password and Google sign-in, account-aware navigation, and sign-out.
- Static coupon setup: code, campaign count, age range, location, gender, discount type, cart thresholds, and expiry fields.
- Coupon title, code generation, background color selection, and local image preview.
- Customer import from the first worksheet of Excel or CSV files.
- Coupon confirmation and a dashboard backed by Realtime Database.
- Dynamic coupon screens consuming an external market-basket analysis API.
- A React Flow editor prototype and reusable calendar and chart components.

Rules are stored as configuration. A server-side rule evaluator, redemption service, and complete promotion backend are not included. Charts use sample data rather than live redemption events.

## Stack

Next.js 13 (Pages Router), React 18, Firebase Authentication and Realtime Database, Tailwind CSS, DaisyUI, Recoil, React Flow, Recharts, and SheetJS.

## Run locally

Use Node.js 22 (used for this review) and npm.

```bash
git clone https://github.com/shivani2442/Promotion-Coupon-Engine.git
cd Promotion-Coupon-Engine
npm ci --legacy-peer-deps
cp .env.example .env.local
# Fill in your own Firebase web configuration, then:
npm run dev
```

Open [localhost:3000](http://localhost:3000). Without configuration, a setup message appears. Restart after changing environment variables. `NEXT_PUBLIC_*` values are browser-visible; never put service-account credentials there.

In your Firebase project:

1. Enable email/password and/or Google authentication and authorize the development domain.
2. Create Realtime Database and set `NEXT_PUBLIC_FIREBASE_DATABASE_URL`.
3. Provision an account through Firebase or sign in with Google. The separate registration component is unfinished and is not a working signup route.
4. Configure and verify database security rules before using real data. Rules are absent from this archive; client-side route guards do not enforce database authorization.

No access to the original Firebase project is required or included.

## Web routes

| Route | Purpose |
| --- | --- |
| `/`, `/login` | Sign in |
| `/home` | Saved coupons |
| `/uploadData` | Customer import |
| `/createCoupon` | Choose coupon type |
| `/definingRules`, `/definingRules1` | Configure static coupon fields |
| `/customizeCoupon` | Preview and code |
| `/confirmCoupons` | Save coupon and recipient references |
| `/dynamicCoupon` | External analysis results |
| `/dynamicPage3` | Customers matching selected products |
| `/reactflow` | Node editor prototype |

For the static flow, visit `/uploadData` first, then use the dashboard's creation control. Required spreadsheet columns: `Username`, `_key`. Optional fields used elsewhere: `CouponsLength`, `Phone`, `Product_1` through `Product_5`. Customer keys concatenate `Username` and `_key`; matching records are replaced on import. Use synthetic evaluation data.

Data paths are `org/<email-prefix>/users` and `org/<email-prefix>/Coupons`. This legacy namespace can collide across email domains and is not verified tenant isolation.

### External analysis service

The dynamic screen requests `GET <NEXT_PUBLIC_ANALYSIS_API_URL>/support/5` (default: `http://localhost:5000`). Expected response: an array with `lhs` (comma-separated products) and `support` fields. The backend, algorithm, dataset, and service setup are absent. Request failures display an error. Delivery choices are UI placeholders; SMS/email sending is not implemented.

## Checks

```bash
npm run lint
npm run build
npm start
npm audit
```

The reviewed version passes lint with warnings and builds successfully. Authenticated Firebase operations and external analysis need separately configured services and have not been verified end to end. See [REVIEW.md](REVIEW.md) for findings and validation limits.

## Known limits

- The archive contains a Next.js/Firebase client, not an Express/MongoDB backend.
- Browser-generated coupon codes have no uniqueness reservation. Reusing a code can overwrite a campaign; concurrent confirmations can race on counters.
- Confirmation attaches coupons to all imported customers. Stored targeting rules and campaign count do not filter or cap recipients.
- Numeric conversions are not comprehensive business validation. Server-side validation, redemption endpoints, and measured redemption analytics are absent.
- Image previews use temporary object URLs and are not persisted. Selected background colors are saved.
- Calendar and flow editor state is local; scheduling execution and persistence are absent.
- Legacy dependencies have reported vulnerabilities, including critical advisories. Review and upgrade before deployment; a successful build does not establish production readiness.

This repository focuses on the supplied web implementation. No mobile application or missing backend has been added.
