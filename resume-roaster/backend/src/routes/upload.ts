import { Router, Request, Response } from 'express';
import { UploadedFile } from 'express-fileupload';
import pdf from 'pdf-parse';

const router = Router();

router.post('/', async (req: Request, res: Response) => {
  try {
    // Check if file exists
    if (!req.files || !req.files.file) {
      return res.status(400).json({ error: 'No file provided' });
    }

    const uploadedFile = req.files.file as UploadedFile;

    // Validate file type
    if (uploadedFile.mimetype !== 'application/pdf') {
      return res.status(400).json({ error: 'Only PDF files are allowed' });
    }

    // Validate file size (10MB max)
    if (uploadedFile.size > 10 * 1024 * 1024) {
      return res.status(400).json({ error: 'File size must be less than 10MB' });
    }

    console.log('📄 Processing PDF:', uploadedFile.name);
    console.log('📊 File size:', (uploadedFile.size / 1024).toFixed(2), 'KB');

    // Extract text from PDF
    const pdfData = await pdf(uploadedFile.data);
    
    const extractedText = pdfData.text.trim();
    const pageCount = pdfData.numpages;
    const wordCount = extractedText.split(/\s+/).length;

    console.log('✅ Text extracted successfully');
    console.log('📄 Pages:', pageCount);
    console.log('📝 Words:', wordCount);
    console.log('📏 Characters:', extractedText.length);

    // Return extracted data
    res.json({
      success: true,
      fileName: uploadedFile.name,
      fileSize: uploadedFile.size,
      pageCount,
      wordCount,
      characterCount: extractedText.length,
      extractedText,
      message: 'PDF uploaded and text extracted successfully'
    });

  } catch (error) {
    console.error('Error processing PDF:', error);
    
    const errorMessage = error instanceof Error ? error.message : 'Failed to process PDF';
    
    res.status(500).json({ error: errorMessage });
  }
});

export default router;
