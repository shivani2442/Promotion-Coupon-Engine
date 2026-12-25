# Promotion/Coupon Engine

A web-based promotion and coupon management project built with **Next.js, React, and Firebase**. It brings customer data, promotion configuration, coupon design, and campaign management into an organization-facing interface.

## Project features

### Organization authentication

Email/password and Google sign-in through Firebase Authentication, with account-aware navigation and sign-out.

### Promotion configuration

A guided coupon creation flow with static and dynamic coupon options. Configuration fields include coupon count, age range, location, gender, discount type, minimum cart value, minimum item count, and expiry date.

### Coupon customization

An interactive coupon preview with an editable title, coupon code, background color, and image selection. Coupon codes can be entered manually or generated from the customization screen.

### Customer data management

Excel and CSV import using SheetJS. Customer records are stored in Firebase Realtime Database and used in the coupon assignment workflow.

### Coupon management

A confirmation screen saves coupon configuration and customer references. The dashboard retrieves saved coupons from Firebase and displays their titles and codes.

### Dynamic promotion analysis

The dynamic coupon interface requests product association and support results from a market-basket analysis API. Selecting a product combination opens a view of customers whose recorded purchases contain those products.

### Visual components

A React Flow canvas represents a coupon workflow with connected nodes. The project also includes calendar components and Recharts visualizations for coupon usage.

## Technology stack

| Area | Technologies |
| --- | --- |
| Web framework | Next.js, React |
| Authentication and data | Firebase Authentication, Firebase Realtime Database |
| Styling | Tailwind CSS, DaisyUI |
| State management | React Context, Recoil |
| Spreadsheet processing | SheetJS |
| Workflow visualization | React Flow |
| Charts | Recharts |

## Project structure

- `pages/` — authentication, dashboard, coupon creation, customization, customer import, and analysis screens.
- `components/` — reusable interface elements, tables, charts, calendar, and workflow nodes.
- `context/` — authentication state and coupon configuration shared across pages.
- `atoms/` — Recoil state for calendar events and modal visibility.
- `utils/` — Firebase configuration and spreadsheet utilities.
- `assets/`, `public/`, `styles/` — images, static assets, and styling.
