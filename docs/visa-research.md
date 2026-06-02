# Deep-Dive Research: Residency/Visa Renewal Workflows (MVP Priority)

This document provides the technical and procedural mapping for our first high-value feature: **Visa/Residency Renewal Support**. It focuses on three key regions relevant to our user personas.

---

## 1. Germany (Berlin): Freelance Residency Renewal (*Aufenthaltstitel*)
**Persona:** Elena, the Stressed Expat.

### Specific Visa Type
*   **§ 21 AufenthG:** Self-employment / Freelance Residency Permit.

### Exact Documents Required
1.  **Antrag auf Erteilung eines Aufenthaltstitels:** The main 8-page application form.
2.  **Prüfungsbericht (Audit Report):** A specific template for freelancers/self-employed that MUST be filled by a tax advisor or auditor.
3.  **Wohnungsgeberbestätigung:** A form signed by the landlord confirming current residency.
4.  **Proof of Health Insurance:** *Mitgliedsbescheinigung* (public) or specific policy details showing coverage for pregnancy/childbirth and no significant deductible (private).
5.  **Financial Evidence:** Latest *Steuerbescheid* (Tax Assessment) and current *Netto-Gewinnermittlung* (Net Profit/Loss statement).

### Key Fields on Forms
*   **Purpose of Stay (§):** Mapping the correct paragraph of the Residence Act.
*   **Means of Subsistence:** Accurate declaration of monthly net income and rent costs.
*   **Insurance Provider Type:** Distinguishing between statutory and private (affects required evidence).

### Deadlines & Renewal Windows
*   **Renewal Window:** Recommended 4-6 weeks before expiry.
*   **The "Fictional Effect":** If filed *on time* (even 1 day before expiry), residency remains legal until a decision is made.
*   **Appointment Window:** Appointments open randomly; needs constant checking.

### Fees & Processing
*   **Fees:** €93 - €113 depending on complexity.
*   **Processing Time:** 4-12 weeks after the appointment.

### Common Mistakes
*   Submitting a *Netto-Gewinnermittlung* without a professional tax advisor's stamp/signature (required for §21).
*   Inadequate health insurance coverage (e.g., travel insurance is not valid).

---

## 2. USA: F-1 Student OPT Application (Form I-765)
**Persona:** Li, the International Student.

### Specific Visa Type
*   **F-1 Post-Completion OPT (Optional Practical Training):** Allows students to work for 12 months after graduation.

### Exact Documents Required
1.  **Form I-765:** Application for Employment Authorization.
2.  **Form I-20:** Must be updated and signed by the DSO (Designated School Official) with an OPT recommendation.
3.  **Form G-1145:** (Optional) For e-notifications of application status.
4.  **Passport/I-94:** Copies of identity and entry records.
5.  **2 Passport Photos:** Strict 2x2 inch requirements.

### Key Fields on Form I-765
*   **Eligibility Category:** Must be **(c)(3)(B)** for post-completion OPT.
*   **SEVIS Number:** Found on the I-20; must match exactly.
*   **Reason for Applying:** "Initial permission to accept employment."
*   **Prior EADs:** Must list any previous work authorizations.

### Deadlines & Renewal Windows
*   **Filing Window:** No earlier than **90 days before** program end date and no later than **60 days after**.
*   **Recommendation Window:** The application MUST reach USCIS within **30 days** of the DSO signing the I-20.

### Fees & Processing
*   **Fees:** $410 (Paper) / $470 (Online) - *Subject to frequent USCIS fee changes*.
*   **Processing Time:** 2-5 months. (Premium processing available for ~$1,500).

### Common Mistakes
*   Filing after the 30-day DSO recommendation window (automatic denial).
*   Incorrect Eligibility Category code.

---

## 3. Thailand: Extension of Stay (TM.7)
**Persona:** Marco, the Digital Nomad / LTR Holder.

### Specific Visa Type
*   **Long-Term Resident (LTR) Visa** or **Non-Immigrant B (Work) Extension.**

### Exact Documents Required
1.  **Form TM.7:** Application for extension of stay.
2.  **TM.30:** Proof of address notification (often requested as a printout of the electronic receipt).
3.  **Bank Book:** Original + copies of every page showing seasoned funds (e.g., 800k THB for retirement or specific salary thresholds).
4.  **Passport Copies:** Every stamped page, every visa page, and the departure card (if applicable).

### Key Fields on Form TM.7
*   **Reason for Extension:** Must match the current visa category precisely.
*   **Address in Thailand:** Must match the TM.30 on file.
*   **Requested Duration:** Usually 1 year (365 days).

### Deadlines & Renewal Windows
*   **Renewal Window:** Usually **45 days** before the current stay expires.
*   **90-Day Reporting (TM.47):** Separate from renewal; mandatory every 90 days.

### Fees & Processing
*   **Fees:** 1,900 THB.
*   **Processing Time:** Usually same-day (for the appointment) with a "consideration period" of 30 days for some categories.

### Common Mistakes
*   Missing the TM.30 update after returning from an international trip.
*   Bank funds not being "seasoned" (held in the account for 2-3 months prior).

---

## 4. Feature Implementation Logic

### "Plain Language" Explanation Requirements
The AI explainer should translate bureaucratic jargon into these three headers for every document:
1.  **"What is this?"**: (e.g., "This is your tax assessment. It proves to the government that your business is making money.")
2.  **"Action Required"**: (e.g., "Take this to your appointment. Do not sign it yet.")
3.  **"Critical Values"**: (e.g., "The number €24,500 in field 42 is what the officer will look for to see if you can support yourself.")

### Deadlines to Track (Automated)
*   **Document Expiry:** Passport, Green Card, Current Visa.
*   **Filing Window Start:** (e.g., 90 days before graduation for OPT).
*   **Filing Window End:** (e.g., the day your visa expires in Germany).
*   **Recommendation Validity:** (e.g., the 30-day I-20 window for USA).
*   **Reporting Cycles:** (e.g., 90-day reports in Thailand).

### Checklist Generation
Every workflow should generate a dynamic checklist:
*   [ ] **Gather Identity Docs:** (Passport, Photos, Current Visa)
*   [ ] **Financial Verification:** (Bank statements, Tax returns, Pay slips)
*   [ ] **Local Keys:** (Landlord signatures, Address registrations)
*   [ ] **The "Final check":** (Signed? Dated? Fee ready in correct currency?)
