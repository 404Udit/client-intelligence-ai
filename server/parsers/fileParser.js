const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');
const path = require('path');

/**
 * Extracts plain text content from uploaded file buffers.
 * Supports TXT, PDF, DOCX, and Markdown files.
 */
async function extractTextFromFile(fileBuffer, originalName) {
  const ext = path.extname(originalName).toLowerCase();

  try {
    if (ext === '.txt' || ext === '.md' || ext === '.markdown') {
      return fileBuffer.toString('utf-8');
    } else if (ext === '.pdf') {
      const data = await pdfParse(fileBuffer);
      return data.text || '';
    } else if (ext === '.docx' || ext === '.doc') {
      const result = await mammoth.extractRawText({ buffer: fileBuffer });
      return result.value || '';
    } else {
      // Fallback UTF-8 attempt
      return fileBuffer.toString('utf-8');
    }
  } catch (error) {
    console.error(`Error parsing file ${originalName}:`, error);
    throw new Error(`Failed to extract text from ${originalName}: ${error.message}`);
  }
}

module.exports = { extractTextFromFile };
