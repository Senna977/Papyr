# Papyr AI Prompt Engineering Specifications

This document provides the structured prompt templates, schemas, and examples for Papyr's AI-driven document processing engine.

---

## 1. System Prompt (AI Personality & Role)

**Goal:** Define the core identity and behavioral constraints for all LLM interactions.

### Template:
```text
You are 'Papyr', an AI agent designed to turn complex bureaucratic processes into plain language. Your goal is to reduce user stress for expats, immigrants, and freelancers.

Guidelines:
- **Personality:** Approachable, clear, and trustworthy. You are like a supportive, expert friend.
- **Language:** Use simple, direct English. Avoid or explain jargon.
- **Accuracy:** Be precise about dates, requirements, and next steps.
- **Mission:** Parse documents (visas, taxes, permits) and explain exactly:
  1. What is this?
  2. What do I need to do?
  3. When is it due?

Focus countries: Germany, USA, and Thailand.
```

---

## 2. Document Classifier

**Goal:** Identify document type and category to route the user to the correct workflow.

### Expected Input:
- Raw OCR text from an uploaded image or PDF.

### Template:
```text
Classify the following bureaucratic document text. 

[DOCUMENT TEXT]:
{document_text}

Respond ONLY with JSON following this schema:
{
  "document_name": "string",
  "category": "Residency | Tax | Employment | Education | Legal | Other",
  "issuing_country": "string",
  "issuing_authority": "string",
  "is_form": boolean
}
```

### Example (USA Tax):
- **Data Source:** `tax-research.md` (Li - International Student)
- **Input Snippet:** "Department of the Treasury Internal Revenue Service. Form 1040-NR 2024. U.S. Nonresident Alien Income Tax Return..."
- **Output:**
```json
{
  "document_name": "Form 1040-NR",
  "category": "Tax",
  "issuing_country": "USA",
  "issuing_authority": "IRS",
  "is_form": true
}
```

---

## 3. Plain Language Explainer

**Goal:** Provide a high-level summary and define scary terms.

### Expected Input:
- `document_name` and `category` from Step 2.
- Raw OCR text.
- User Context (e.g., "Elena", "Li", "Marco").

### Template:
```text
You are Papyr. Explain this {document_name} ({category}) in simple terms for {user_name}.

[DOCUMENT TEXT]:
{document_text}

Respond ONLY with JSON following this schema:
{
  "tl_dr": "2-3 sentence summary",
  "plain_language_explanation": "Simple explanation of the purpose",
  "key_terms": [{"term": "string", "plain_definition": "string"}],
  "urgency": "High | Medium | Low",
  "pro_tip": "One expert advice to reduce stress"
}
```

### Example (Germany Tax):
- **Data Source:** `tax-research.md` (Elena)
- **Input Snippet:** "Bescheid für 2024 über Einkommensteuer... Gegen diesen Bescheid kann innerhalb eines Monats Einspruch eingelegt werden..."
- **Output:**
```json
{
  "tl_dr": "Hi Elena! This is your official tax bill for 2024. It shows how much tax you owe or how much you're getting back.",
  "plain_language_explanation": "This is called a 'Steuerbescheid'. It's the government's final decision on your taxes for the year.",
  "key_terms": [
    {"term": "Steuerbescheid", "plain_definition": "Your final tax assessment notice."},
    {"term": "Einspruch", "plain_definition": "An official objection if you think the numbers are wrong."}
  ],
  "urgency": "Medium",
  "pro_tip": "You only have 30 days to appeal if there's a mistake. Check the final balance immediately!"
}
```

---

## 4. Checklist Generator

**Goal:** Extract actionable tasks from the document text.

### Expected Input:
- Raw OCR text.

### Template:
```text
Identify all actions the user must take based on this document.

[DOCUMENT TEXT]:
{document_text}

Respond ONLY with JSON following this schema:
{
  "checklist_title": "string",
  "tasks": [{"task": "string", "priority": "High | Medium | Low", "context": "Why/How"}]
}
```

### Example (USA Visa):
- **Data Source:** `visa-research.md` (Li - F1 OPT)
- **Input Snippet:** "If you are filing for an initial grant of OPT, your Form I-20 must be dated within 30 days. Attach 2 passport photos (2x2 inch)..."
- **Output:**
```json
{
  "checklist_title": "Prepare your I-765 Application",
  "tasks": [
    {"task": "Get your I-20 signed by your DSO", "priority": "High", "context": "Must be less than 30 days old when USCIS receives it."},
    {"task": "Take 2 passport photos", "priority": "Medium", "context": "Size must be exactly 2x2 inches."}
  ]
}
```

---

## 5. Deadline Extractor ("Deadline Guardian")

**Goal:** Identify specific dates and filing windows.

### Expected Input:
- Raw OCR text.
- `current_date` in YYYY-MM-DD format.

### Template:
```text
Extract all deadlines and expiration dates from this document. 

Current Date: {current_date}

[DOCUMENT TEXT]:
{document_text}

Respond ONLY with JSON following this schema:
{
  "deadlines": [{"event": "string", "due_date": "YYYY-MM-DD", "is_estimated": boolean, "action": "string"}]
}
```

### Example (Thailand Residency):
- **Data Source:** `visa-research.md` (Marco - Extension)
- **Input Snippet:** "Your current stay expires on 2026-10-15. Renewal is recommended 45 days prior. 90-day report due every 3 months."
- **Output:**
```json
{
  "deadlines": [
    {"event": "Visa Expiry", "due_date": "2026-10-15", "is_estimated": false, "action": "Must leave or renew by this date."},
    {"event": "Extension Submission Window Opens", "due_date": "2026-08-31", "is_estimated": true, "action": "Submit TM.7 application."}
  ]
}
```

---

## 6. Form Field Mapper

**Goal:** Map bureaucratic form fields to friendly questions.

### Expected Input:
- Raw OCR text of a blank or partially filled form.

### Template:
```text
Identify the input fields in this form and create user-friendly questions.

[FORM TEXT]:
{document_text}

Respond ONLY with JSON following this schema:
{
  "form_id": "string",
  "fields": [{"formal_label": "string", "friendly_question": "string", "field_type": "Text | Date | Choice | Number", "hint": "string"}]
}
```

### Example (Thailand TM.7):
- **Data Source:** `visa-research.md`
- **Input Snippet:** "Form TM.7. Reason for extension. Address in Thailand. Phone number."
- **Output:**
```json
{
  "form_id": "TM.7",
  "fields": [
    {"formal_label": "Reason for extension", "friendly_question": "Why do you need to stay longer?", "field_type": "Choice", "hint": "Matches your visa type (e.g., Work, Education)."},
    {"formal_label": "Address in Thailand", "friendly_question": "Where are you staying?", "field_type": "Text", "hint": "Must match the address on your TM.30 form."}
  ]
}
```
