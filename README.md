# Nexus Platform — Investor & Entrepreneur Collaboration

A full-featured collaboration platform connecting investors and entrepreneurs, built with React + Vite.

## Live Demo

> Deploy to Vercel and add your link here

## Features

### Week 1 — Scheduling & Calendar
- Meeting calendar with FullCalendar integration
- Add/edit availability slots
- Send, accept, and decline meeting requests
- Confirmed meetings shown on dashboard

### Week 2 — Video Call & Document Chamber
- Video call room UI with WebRTC-style interface
- Start/End call, mute mic, toggle camera, screen share
- Document Chamber for deals and contracts
- Upload and preview PDFs/docs
- E-signature pad (draw or type)
- Document status labels: Draft / In Review / Signed

### Week 3 — Payments, Security & Polish
- Wallet dashboard with deposit, withdraw, transfer
- Transaction history table
- Fund a Deal flow (Investor → Entrepreneur)
- Multi-step login with 2FA OTP mockup
- Password strength meter
- Role-based UI (Investor vs Entrepreneur dashboards)
- Animated stats with count-up effect
- Quick action buttons
- Fundraising progress bar

## Tech Stack

- React 18
- Vite
- FullCalendar
- CSS Variables (Dark Theme)
- LocalStorage for data persistence

## Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/YOUR_USERNAME/nexus-platform.git
cd nexus-platform
```

### 2. Install dependencies

```bash
npm install
npm install @fullcalendar/react @fullcalendar/daygrid @fullcalendar/timegrid @fullcalendar/interaction
```

### 3. Run locally

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

## Project Structure

```
src/
├── App.jsx                        # Main layout with sidebar and routing
├── index.css                      # Global dark theme styles
├── components/
│   ├── Calendar/
│   │   ├── MeetingCalendar.jsx    # FullCalendar integration
│   │   ├── AvailabilitySlot.jsx   # Add/edit availability
│   │   └── Calendar.css
│   ├── VideoCall/
│   │   ├── VideoCallRoom.jsx      # Video call UI
│   │   ├── CallControls.jsx       # Mic/camera/screen controls
│   │   └── VideoCall.css
│   ├── DocumentChamber/
│   │   ├── DocumentChamber.jsx    # Document management
│   │   ├── DocumentCard.jsx       # Individual document card
│   │   ├── SignaturePad.jsx       # E-signature (draw/type)
│   │   └── DocumentChamber.css
│   ├── Payments/
│   │   ├── PaymentDashboard.jsx   # Wallet + transactions
│   │   ├── TransactionHistory.jsx # Transaction table
│   │   ├── FundingFlow.jsx        # Investor → Entrepreneur funding
│   │   └── Payments.css
│   └── Security/
│       ├── TwoFactorAuth.jsx      # Multi-step login + 2FA OTP
│       ├── PasswordStrength.jsx   # Password strength meter
│       └── Security.css
├── pages/
│   ├── InvestorDashboard.jsx      # Investor role dashboard
│   ├── EntrepreneurDashboard.jsx  # Entrepreneur role dashboard
│   └── Pages.css
└── utils/
    ├── mockData.js                # Shared mock data
    └── roleGuard.js               # Role-based navigation helper
```

## Role Switching

The platform supports two roles:

| Role | Features |
|---|---|
| Entrepreneur | Fundraising progress, milestones, document upload, pitch scheduling |
| Investor | Portfolio overview, ROI tracking, deal funding, meeting scheduling |

Switch roles using the **Switch Role** button in the sidebar.

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your GitHub repo
4. Click Deploy

Vercel auto-deploys on every push to `main`.

## Internship Info

**Project:** Nexus Platform Frontend Internship  
**Duration:** 3 Weeks  
**Stack:** React, Vite, FullCalendar, CSS  

| Week | Milestone | Status |
|---|---|---|
| Week 1 | Calendar & Setup | ✅ Done |
| Week 2 | Video Call & Documents | ✅ Done |
| Week 3 | Payments, Security & Polish | ✅ Done |

## Screenshots

> Add screenshots of your deployed app here

## License

MIT
