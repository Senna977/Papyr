# Deep-Dive Research: Residency/Visa Renewal Workflows

This report details the exact requirements, forms, and pain points for residency and visa renewals in Germany, the USA, and Thailand. This research supports the MVP development for Papyr's first feature.

---

## 1. Germany (Berlin Focus): Freelance Residency Permit Renewal

### Workflow: Renewal of *Aufenthaltstitel* for Freelance/Self-Employment
In Germany, residency permits are usually issued for 1-3 years. Renewing them requires proving that the business is still viable and the individual is self-sufficient.

*   **Primary Form:** *Antrag auf Erteilung eines Aufenthaltstitels* (Application for Issuance of a Residence Permit).
*   **Supporting Forms:**
    *   *Prüfungsbericht* (Audit report): Must be completed by a tax advisor (*Steuerberater*).
    *   *Wohnungsgeberbestätigung* (Confirmation of residence): Signed by the landlord.
*   **Required Evidence:**
    *   Valid Passport + current biometric photo.
    *   Proof of Health Insurance: *Mitgliedsbescheinigung* for public, or detailed policy for private.
    *   Financial Sustainability: Latest *Steuerbescheid* (Tax assessment) and current *Netto-Gewinnermittlung* (Net profit calculation).
    *   Bank Statements: Usually the last 3-6 months.
*   **Deadlines:**
    *   Recommended to apply **4-6 weeks** before expiration.
    *   **Legal "Hook":** If the application is submitted *before* the expiry date, the current permit remains valid under "Fictional Effect" (*Fiktionswirkung*) until a decision is made.
*   **Common Pain Points:**
    *   **Appointment Scarcity:** Finding a *Termin* at the *Einwanderungsamt* (LEA) is notoriously difficult.
    *   **The "Black Box" of Tax Docs:** Expats struggle to understand which fields in their *Steuerbescheid* matter.
    *   **Language Barrier:** Forms are often German-only, even if the website has English summaries.

---

## 2. USA: Permanent Resident Card (Green Card) Renewal

### Workflow: Form I-90 Replacement/Renewal
Green Cards are typically valid for 10 years. The renewal process is primarily about identity verification and background checks.

*   **Primary Form:** **Form I-90**, Application to Replace Permanent Resident Card.
*   **Filing Method:** Can be filed online via a USCIS account or by mail.
*   **Fees:**
    *   $415 (online filing).
    *   $465 (paper filing).
    *   Optional $85 Biometrics fee (depending on category).
*   **Required Evidence:**
    *   Your current/expired Green Card.
    *   A copy of a government-issued ID (Passport, Driver's License).
    *   Evidence of Name Change (if applicable): Marriage certificate, divorce decree, or court order.
*   **Deadlines:**
    *   Apply within **6 months** of the expiration date.
    *   USCIS recommends not applying more than 6 months in advance.
*   **Common Pain Points:**
    *   **Extreme Processing Times:** Can take 12-24 months. Users often need an "ADIT stamp" in their passport as temporary proof of status.
    *   **Lost Card Panic:** If the card is lost, the requirements for "evidence" become much more stressful for the user.
    *   **Fee Confusion:** Calculating the exact fee based on the reason for replacement (e.g., card never received vs. card expired).

---

## 3. Thailand: Extension of Temporary Stay (TM.7)

### Workflow: 1-Year Extension for Work (Non-B) or Long-Term Residency
Thailand requires frequent check-ins. Even with a 1-year extension, users must still do "90-day reporting."

*   **Primary Form:** **TM.7**, Application for Extension of Temporary Stay.
*   **Associated Forms:**
    *   **TM.30:** Landlord's notification of residence (crucial "gatekeeper" document).
    *   **TM.47:** 90-Day Reporting form.
*   **Required Evidence:**
    *   Passport: Original and copies of *every* page with a stamp or visa.
    *   Departure Card (TM.6): If still held by the user.
    *   Photos: 4cm x 6cm (very specific size requirement).
    *   Financial Proof: Bank book showing specific seasoned funds (e.g., 800,000 THB for retirement) or employment tax records for Work Visas.
    *   Company Docs: For Work Visas, a massive stack of certified company registration and tax docs.
*   **Deadlines:**
    *   Apply within **45 days** of the current stay expiring.
    *   90-day reports must be filed within 15 days before or 7 days after the 90-day mark.
*   **Common Pain Points:**
    *   **Physical Presence:** Most renewals require a full day spent at the Immigration Office (e.g., Chaeng Watthana).
    *   **"Copy" Culture:** Requiring every single passport page to be copied and signed.
    *   **TM.30 Complexity:** If a user stays in a hotel or moves, the TM.30 must be updated, or their renewal will be blocked.

---

## MVP Feature Recommendations for Papyr

1.  **Form Pre-Filler:** Automate the mapping of Passport/ID data onto the I-90 (USA) or TM.7 (Thailand).
2.  **German Mail Explainer:** Specifically parse the *Steuerbescheid* and *Mitgliedsbescheinigung* for German expats to confirm they meet the "Evidence" criteria.
3.  **The "Deadline Guardian":**
    *   **Germany:** Flag the 6-week "Safe Window" for appointments.
    *   **USA:** Flag the 6-month opening for I-90.
    *   **Thailand:** Sync the 90-day reporting cycle with the 1-year extension date.
