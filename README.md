# Prime Minister Disaster Relief Fund (PMDRF) – Donation & Routing Portal

A modern, fast, zero-dependency static web application designed to guide international and domestic contributors directly to official Government of Nepal disaster relief bank accounts, licensed card payment gateways, and QR networks.

Designed for deployment on **pmdrf.prabesh.tech** / **pmdrf.prabe.sh**.

---

## Key Features

1. **Card Payment Gateways Guide**:
   - **Himalayan Bank Gateway** (`pmrelieffund.himalayanbank.com`): Supports **Visa, Mastercard, American Express (AMEX), Discover, Diners Club, JCB, UnionPay** with 3D Secure authentication.
   - **NCHL GetPay Portal** (`pmdrf.nchl.com.np`): Supports **Visa, Mastercard** with Cybersource gateway.
   - **Nabil Bank nRemit Gateway** (`nbankbynabil.nabilbank.com`): Supports **Visa, Mastercard, UnionPay**.

2. **Interactive QR Standees (High-Resolution & Enlargeable)**:
   - **Fonepay Standees (8 Banks)**: Nabil Bank (Default), Himalayan Bank, Global IME Bank, Rastriya Banijya Bank, Nepal Bank, Everest Bank, Agricultural Development Bank, Laxmi Sunrise Bank.
   - **Verification Specs Table**:
     - Merchant: `Prime Minister Disaster Relief Fund`
     - Terminal: `2222040021637156`
     - Branch: `Teendhara`
     - Acquired by: `Nabil Bank Limited`
   - **NepalPay QRs (NCHL)**: Laxmi Sunrise Bank & Himalayan Bank NepalQR.
   - **Cross-Border QR**: UPI-India (Google Pay, PhonePe, Paytm, BHIM), UnionPay, Alipay+.
   - **Enlarge Fullscreen Lightbox & 1-Click Download**.

3. **SWIFT Wire & Official Bank Directory**:
   - All 10 official NPR and USD accounts from [PMO_Notice_Final_27_08_2026.pdf](assets/PMO_Notice_Final_27_08_2026.pdf).
   - Instant search filter by bank name, account number, or SWIFT code.
   - Currency filter pills (`All`, `NPR`, `USD`).
   - **1-Click Copy** buttons for Account Numbers, SWIFT Codes, Branch names, and Account Title with real-time feedback toast.

4. **Remittance Channel Instructions**:
   - Step-by-step guides for **Remitly**, **Wise**, **TapTapSend**, **Western Union**, and **GME**.
   - Verified recipient card with 1-click copy:
     - First Name: `PM DAIBI PRAKOP`
     - Last Name: `UDAR KOSH`
     - Bank: `Rastriya Banijya Bank` (Account: `1130100003762001`) or `Himalayan Bank (USD)` (`01905631210046`, SWIFT: `HIMANPKA`)
     - Address: `Singha Durbar, Kathmandu, 44600`
   - Lightbox gallery of verified visual guides and fee tips.

5. **Government Contacts & Helplines**:
   - Emergency contacts: NEOC Toll Free `1234`, Hello Sarkar `+977-015971000`, `+977-9851145045`.
   - Direct download link for the official government notice PDF.

---

## Project Structure

```text
pmdrf/
├── index.html                   # Main semantic, accessible HTML5 page
├── wrangler.jsonc               # Cloudflare Workers static assets config
├── package.json                 # Project configuration and deploy scripts
├── AGENTS.md                    # Cloudflare Workers guidance rules
├── assets/
│   ├── css/
│   │   └── style.css            # Responsive CSS design system
│   ├── js/
│   │   └── app.js               # Interactive tabs, filters, copying & modal
│   ├── images/                  # Emblem, logos, card icons, and remittance guides
│   └── qr/                      # High-res downloaded Fonepay, NepalPay & UPI standees
└── images/                      # Original instruction screenshots
```

---

## Local Development & Cloudflare Deployment

In accordance with [AGENTS.md](AGENTS.md):

### Run Locally
```bash
npx wrangler dev
```

### Deploy to Cloudflare Workers / Pages
```bash
npx wrangler deploy
```

## Domain & Deployment Status

| Field | Value |
| :--- | :--- |
| **Domain / Route** | https://pmdrf.prabe.sh & https://pmdrf.mutton.world |
| **Status** | Active (`prabe.sh`) / **Expiring (`mutton.world`)** |
| **Expiration** | `mutton.world`: **Jan 16, 2027** |
| **Hosting** | Cloudflare Workers (`pmdrf-nepal`, `pmdrf`) |
| *Last verified* | `2026-12-31` |
