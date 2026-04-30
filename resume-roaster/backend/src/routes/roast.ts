import { Router, Request, Response } from 'express';
import { UploadedFile } from 'express-fileupload';
import { PDFProcessor } from '../services/pdfProcessor';
import { ResumeAnalyzer } from '../services/resumeAnalyzer';

const router = Router();

router.post('/', async (req: Request, res: Response) => {
  try {
    // Check if file exists
    if (!req.files || !req.files.file) {
      return res.status(400).json({ error: 'No file provided' });
    }

    const uploadedFile = req.files.file as UploadedFile;

    // Process and validate the PDF
    const processedFile = PDFProcessor.process(uploadedFile);

    // Analyze the resume
    const result = await ResumeAnalyzer.analyze(processedFile);

    res.json(result);
  } catch (error) {
    console.error('Error processing resume:', error);
    
    const errorMessage = error instanceof Error ? error.message : 'Failed to process resume. Please try again.';
    
    res.status(500).json({ error: errorMessage });
  }
});

export default router;
