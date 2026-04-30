import { analyzeResume as analyzeWithGemini, RoastResult } from './gemini';
import { ProcessedFile } from './pdfProcessor';

export class ResumeAnalyzer {
  static async analyze(file: ProcessedFile): Promise<RoastResult> {
    try {
      // Use Gemini to analyze the resume
      const result = await analyzeWithGemini(file.base64);

      // Validate the result
      this.validateResult(result);

      return result;
    } catch (error) {
      console.error('Resume analysis error:', error);
      throw new Error('Failed to analyze resume');
    }
  }

  private static validateResult(result: RoastResult): void {
    if (!result.score || result.score < 0 || result.score > 100) {
      throw new Error('Invalid score in analysis result');
    }

    if (!result.verdict || !result.severity || !result.roast) {
      throw new Error('Incomplete analysis result');
    }

    if (!Array.isArray(result.fixes) || result.fixes.length !== 3) {
      throw new Error('Invalid fixes in analysis result');
    }
  }
}
