import { Router, Request, Response } from 'express';
import { UploadedFile } from 'express-fileupload';
import { analyzeResume } from '../services/anthropic';

const router = Router();

router.post('/', async (req: Request, res: Response) => {
  try {
    // Check if file exists
    if (!req.files || !req.files.file) {
      return res.status(400).json({ error: 'No file provided' });
    }

    const file = req.files.file as UploadedFile;

    // Validate file type
    if (file.mimetype !== 'application/pdf') {
      return res.status(400).json({ error: 'Only PDF files are accepted' });
    }

    // Validate file size (already handled by middleware, but double-check)
    if (file.size > 10 * 1024 * 1024) {
      return res.status(400).json({ error: 'File size must be under 10MB' });
    }

    // Convert to base64
    const base64 = file.data.toString('base64');

    // Analyze with Claude
    const result = await analyzeResume(base64);

    res.json(result);
  } catch (error) {
    console.error('Error processing resume:', error);
    res.status(500).json({ 
      error: 'Failed to process resume. Please try again.' 
    });
  }
});

export default router;
