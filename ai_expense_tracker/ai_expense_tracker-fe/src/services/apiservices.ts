import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

const apiService = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'text/event-stream',
    },
});

const get = async (endpoint: string) => {
    const response = await apiService.get(endpoint);
    return response;
}

const post = async (endpoint: string, data: any) => {
    const response = await apiService.post(endpoint, data);
    return response;
}

const getStream = async (endpoint: string, data: any) => {
    const response = await apiService.get(endpoint, data);
    return response;
}

const postStream = async (endpoint: string, data: any) => {
    const response = await apiService.post(endpoint, data);
    return response;
}

export { get, post, getStream, postStream };
