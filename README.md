# LPU ReturnLoop · Campus Lost & Found Platform
> **INT335 · Design Thinking · Campus Innovation Project (P04)**  
> **Course:** INT335 · Design Thinking · 2 Credits · Session 2026–27  
> **Department:** Department of Full Stack Application Development, School of Computer Science & Engineering  
> **Faculty:** Lovely Faculty of Technology and Sciences, Lovely Professional University (LPU)  
> **Submission Google Form:** [forms.gle/3whaWAWZ3s6otVJ3A](https://forms.gle/3whaWAWZ3s6otVJ3A)  
> **Team Assessment:** Continuous Assessment — Group Innovation Project (100 Marks)

---

## 📌 Project Overview: P04 · Lost on a 600-Acre Campus

### The Problem
ID cards, laptops, chargers, water bottles, and document files lost across LPU’s massive 600-acre campus rarely find their way back. Losing an ID card immediately blocks mess entry, library access, hostel turnstiles, and exam hall entry. Yet, finders face heavy friction handing items over, and students have no single trusted channel to look. Unofficial WhatsApp and Instagram groups are flooded, unmoderated, and lack privacy and claim verification.

### Core Design Challenge (HMW)
> *"How might we make returning a found item the easy, natural choice — and searching for a lost one quick and trustworthy?"*

---

## 🚀 Key Web Application Features

1. **Finder-First 30-Second Quick Drop Flow**:
   - Reduces reporting friction with 1-click category chips.
   - Built-in LPU Student ID card OCR/regex helper that automatically protects privacy by masking registration numbers (`1220****`).
   - Generates anti-fraud verification challenge questions to prevent opportunistic theft.
   - **Campus Karma & Canteen Incentives**: Rewards finders with +50 Karma points redeemable for UniMall Nescafe & cafeteria vouchers.

2. **600-Acre Campus Interactive Geographic Map**:
   - Visual vector map covering key campus nodes: **Block 34 (CSE)**, **Block 36 (Lecture Halls)**, **Central Library**, **UniMall**, **BH-1 to BH-7 (Boys Hostels)**, **GH Complex (Girls Hostels)**, and **Baldev Raj Mittal Unipolis**.
   - Real-time drop-point pins showing items physically waiting at each desk.

3. **Multi-Step Verified Claim Protocol**:
   - Claimants must answer the finder's security question before release.
   - Generates a tamper-proof 4-digit Handover Claim OTP for physical desk collection.

4. **Campus Security Desk & Staff Kiosk Mode**:
   - Designed for security guards (e.g. Subhash Kumar at Block 34) and library counter staff.
   - Physical bin management system (`Bin A-01`, `Bin B-02`, etc.) to eliminate physical clutter.
   - OTP verification station to log handovers and prevent disputes.

5. **INT335 Design Thinking Academic Showcase (Evaluator Ready)**:
   - Full 5-stage case study embedded directly into the UI:
     - **Stage 1 (Empathize):** 8 primary field interviews, Empathy Map Canvas, User Persona (Aman Sharma).
     - **Stage 2 (Define):** Point of View (POV) statement and 4 generative HMW questions.
     - **Stage 3 (Ideate):** 18 brainstormed ideas evaluated via a 2x2 Feasibility vs. Impact Matrix.
     - **Stage 4 (Prototype):** Evolution from paper mockups to low-fi QR drop boxes to high-fi web app.
     - **Stage 5 (Test & Iterate):** 5 campus simulation tests, Feedback Capture Matrix, and Iteration Record.
   - **7 Semester Checkpoint Tracker (CP1 to CP7)** with direct link to the course submission form.
   - **One-Click Printable / Exportable Academic Dossier** conforming to university evaluation criteria.

---

## 🛠️ How to Run the Web Application

### Option 1: Using Python (Recommended)
From the project folder, run:
```bash
python3 server.py
```
Then open your browser at:
```
http://localhost:8000
```

### Option 2: Direct Browser Launch
Simply double-click or open `index.html` in any modern web browser (Google Chrome, Safari, Edge, Firefox).

---

## 📂 Project Structure
```
lpu-campus-lost-and-found/
├── index.html       # Complete application DOM & INT335 Academic Showcase
├── styles.css       # Responsive design system & print stylesheet for report
├── app.js           # Client-side engine, state management & interactive SVG map
├── server.py        # Lightweight Python 3 local server with port fallback
└── README.md        # Complete documentation & course alignment notes
```

---

## 👥 INT335 Team Roles & Compliance
- **Team Lead & Research Lead:** Piyush Kumar (Reg: 12204918)
- **UI/UX & Map Prototyping:** Team Member 2
- **Full Stack Development:** Team Member 3
- **Field Testing & Guard Validation:** Team Member 4
- **Academic Ethics:** Verified adherence to Section 11 & Section 12 (AI usage and authentic campus research).
