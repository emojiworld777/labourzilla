# Labourzilla Concierge Pilot Playbook

Locked strategy: **Pan-India brand & intake -> Open marketplace with optional inspections & milestone payments -> Commercial startup -> Validation pilot first**.

## 1. Run Locally (2 minutes)
```powershell
python "D:\labour zilla\labourzilla-pilot\server.py"
```
- Homepage: `http://127.0.0.1:8085/`
- Browse Jobs feed: `http://127.0.0.1:8085/jobs`
- Post a Project / Join as Pro: `http://127.0.0.1:8085/post-project`
- Pro Membership Plans (INR): `http://127.0.0.1:8085/membership`
- Manual Pilot Ops Console: `http://127.0.0.1:8085/ops`
- Data persists to `D:\labour zilla\labourzilla-pilot\pilot.db` with 1-click CSV exports.

## 2. How to Handle Pan-India Without Cold-Start Failure
1. Accept requirements and pro signups from **any city/pincode in India**.
2. Open `/ops` daily and check the **City Filter** to spot your top 1–2 dense clusters (e.g., where you have >= 10 pros and >= 5 leads).
3. Spend 80% of manual outreach (hardware shops, site visits, RWA groups) in your top cluster first, while keeping Pan-India intake open.

## 3. Manual Concierge Workflow (First 10 Repairs + 3–5 Projects)
1. **Receive Brief:** Customer submits Smart Project Builder -> verify missing info via a 3-minute WhatsApp/phone call.
2. **Collect 2–3 Standardised Bids:** Message nearby registered pros (`ops.html` Supply Pool) and require itemised **Labour**, **Material**, **Timeline**, **Warranty**, and **Exclusions** (never accept a single lump-sum text).
3. **Log Match & Send Comparison:** Enter bids in `/ops` -> share standardised table with the customer -> ask if they want optional site inspection / milestone tracking.
4. **Close & Log Passport:** Mark match `Completed & Paid`, record GMV and customer satisfaction, and log proof photos for the pro's Project Passport.

## 4. Validation Interview Prompts (Target: 20 Homeowners + 15 Contractors)
- **Homeowners / Builders:** "How did you verify your last plumber/contractor? What broke down—price surprises, delays, or quality? Would you pay for an independent milestone check?"
- **Contractors / Workers:** "What makes you walk away from lead-gen apps today? Will you submit an itemised labour + material quote if the customer brief is pre-scoped?"
