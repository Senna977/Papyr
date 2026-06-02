import express, { Request, Response } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import db from '../db';

const router = express.Router();

// Mock user ID for now
const MOCK_USER_ID = 1;

// Multer configuration for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(__dirname, '../../uploads');
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

// 1. POST /api/upload
router.post('/upload', upload.single('document'), (req: Request, res: Response) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }

  const { filename, path: filePath, mimetype, size } = req.file;

  try {
    const stmt = db.prepare('INSERT INTO documents (user_id, filename, original_path, file_type, file_size, status) VALUES (?, ?, ?, ?, ?, ?)');
    const result = stmt.run(MOCK_USER_ID, filename, filePath, mimetype, size, 'uploaded');

    res.json({ 
      message: 'Document uploaded successfully', 
      documentId: result.lastInsertRowid,
      filename: filename
    });
  } catch (error) {
    console.error('Error saving document:', error);
    res.status(500).json({ error: 'Failed to save document metadata' });
  }
});

// 2. GET /api/documents/:id
router.get('/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  
  try {
    const document = db.prepare('SELECT * FROM documents WHERE id = ? AND user_id = ?').get(id, MOCK_USER_ID);
    if (!document) {
      return res.status(404).json({ error: 'Document not found' });
    }
    
    const explanation = db.prepare('SELECT * FROM explanations WHERE document_id = ?').get(id) as any;
    const checklist = db.prepare('SELECT * FROM checklists WHERE document_id = ?').get(id) as any;
    
    res.json({
      ...document as any,
      explanation: explanation ? { ...explanation, key_terms: JSON.parse(explanation.key_terms_json) } : null,
      checklist: checklist ? { ...checklist, items: JSON.parse(checklist.items_json) } : null
    });
  } catch (error) {
    console.error('Error fetching document metadata:', error);
    res.status(500).json({ error: 'Failed to fetch document metadata' });
  }
});

// 3. POST /api/documents/:id/process
router.post('/:id/process', async (req: Request, res: Response) => {
  const documentId = req.params.id;

  try {
    db.prepare('UPDATE documents SET status = ? WHERE id = ?').run('processing', documentId);

    console.log(`Processing document ${documentId}...`);
    await new Promise(resolve => setTimeout(resolve, 2000));

    const plainLanguageSummary = 'This document appears to be a residency permit application form for Germany. It requires proof of business viability, health insurance, and confirmation of residence.';
    const keyTerms = JSON.stringify([
      { term: 'Aufenthaltstitel', definition: 'Residence permit' },
      { term: 'Fiktionswirkung', definition: 'The legal effect where your current permit remains valid while renewal is pending' },
      { term: 'Wohnungsgeberbestätigung', definition: 'Confirmation of residence signed by the landlord' }
    ]);
    const checklistTitle = 'German Freelance Residency Renewal';
    const checklistItems = JSON.stringify([
      { text: 'Complete "Antrag auf Erteilung eines Aufenthaltstitels"', completed: false },
      { text: 'Get "Prüfungsbericht" from your tax advisor', completed: false },
      { text: 'Ask landlord for "Wohnungsgeberbestätigung"', completed: false },
      { text: 'Obtain health insurance "Mitgliedsbescheinigung"', completed: false }
    ]);
    const deadlineDate = '2026-07-15';
    const deadlineTitle = 'German Residency Renewal Submission Window';

    db.prepare('INSERT INTO explanations (document_id, plain_language_summary, key_terms_json) VALUES (?, ?, ?)')
      .run(documentId, plainLanguageSummary, keyTerms);

    db.prepare('INSERT INTO checklists (document_id, title, items_json) VALUES (?, ?, ?)')
      .run(documentId, checklistTitle, checklistItems);

    db.prepare('INSERT INTO deadlines (user_id, document_id, title, due_date, urgency, category, status) VALUES (?, ?, ?, ?, ?, ?, ?)')
      .run(MOCK_USER_ID, documentId, deadlineTitle, deadlineDate, 'high', 'VISA', 'pending');

    db.prepare('UPDATE documents SET status = ? WHERE id = ?').run('done', documentId);

    res.json({
      message: 'Document processed successfully',
      explanation: {
        plain_language_summary: plainLanguageSummary,
        key_terms: JSON.parse(keyTerms)
      },
      checklist: {
        title: checklistTitle,
        items: JSON.parse(checklistItems)
      },
      deadline: {
        title: deadlineTitle,
        due_date: deadlineDate
      }
    });
  } catch (error) {
    console.error('Error processing document:', error);
    db.prepare('UPDATE documents SET status = ? WHERE id = ?').run('error', documentId);
    res.status(500).json({ error: 'Failed to process document' });
  }
});

// 4. GET /api/documents/deadlines
router.get('/deadlines', (req: Request, res: Response) => {
  try {
    const deadlines = db.prepare(`
      SELECT d.*, doc.filename as document_name 
      FROM deadlines d 
      LEFT JOIN documents doc ON d.document_id = doc.id 
      WHERE d.user_id = ? 
      ORDER BY d.due_date ASC
    `).all(MOCK_USER_ID);
    res.json(deadlines);
  } catch (error) {
    console.error('Error fetching deadlines:', error);
    res.status(500).json({ error: 'Failed to fetch deadlines' });
  }
});

// 5. GET /api/documents (for the list)
router.get('/', (req: Request, res: Response) => {
  try {
    const documents = db.prepare('SELECT * FROM documents WHERE user_id = ? ORDER BY uploaded_at DESC').all(MOCK_USER_ID);
    res.json(documents);
  } catch (error) {
    console.error('Error fetching documents:', error);
    res.status(500).json({ error: 'Failed to fetch documents' });
  }
});

export default router;
