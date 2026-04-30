import { UploadedFile } from 'express-fileupload';

export interface ProcessedFile {
  base64: string;
  size: number;
  mimetype: string;
  name: string;
}

export class PDFProcessor {
  private static readonly MAX_SIZE = 10 * 1024 * 1024; // 10MB
  private static readonly ALLOWED_MIMETYPE = 'application/pdf';

  static validate(file: UploadedFile): void {
    if (file.mimetype !== this.ALLOWED_MIMETYPE) {
      throw new Error('Only PDF files are accepted');
    }

    if (file.size > this.MAX_SIZE) {
      throw new Error('File size must be under 10MB');
    }
  }

  static process(file: UploadedFile): ProcessedFile {
    this.validate(file);

    const base64 = file.data.toString('base64');

    return {
      base64,
      size: file.size,
      mimetype: file.mimetype,
      name: file.name,
    };
  }
}
