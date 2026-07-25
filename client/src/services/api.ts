import axios from 'axios';
import { ClientIntelligenceReport } from '../types/report';

const API_BASE = '/api';

export async function parseUploadedFile(file: File): Promise<{ text: string; filename: string }> {
  const formData = new FormData();
  formData.append('file', file);

  const response = await axios.post<{ text: string; filename: string }>(
    `${API_BASE}/parse-file`,
    formData,
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }
  );
  return response.data;
}

export async function analyzeConversationApi(conversation: string): Promise<ClientIntelligenceReport> {
  const response = await axios.post<ClientIntelligenceReport>(
    `${API_BASE}/analyze`,
    { conversation }
  );
  return response.data;
}
