import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000'; // Default API URL

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const apiService = {
  sendMessage: async (message: string) => {
    try {
      const response = await apiClient.post('/chat', { message });
      return response.data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  },
  
  respondToDecision: async (decision: string, decisionMessage?: string) => {
    try {
      const response = await apiClient.post('/chat', { decision, decisionMessage });
      return response.data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }
};
