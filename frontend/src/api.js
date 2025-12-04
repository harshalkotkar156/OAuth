import axios from 'axios';
const backendUrl = import.meta.env.VITE_API_URL;
const api = axios.create({
    baseURL:`${backendUrl}/auth`,
    // withCredentials: true,
});

const noteApi = axios.create({
    baseURL: `${backendUrl}/notes/`,
});

noteApi.interceptors.request.use((config) => {
    const userInfo = localStorage.getItem('user-info');
    if (userInfo) {
        const token = JSON.parse(userInfo)?.token;
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
    }
    return config;
});

export const googleAuth = (code) => api.get(`/google?code=${code}`);

// Note APIs
export const getNotes = () => noteApi.get('/');
export const createNote = (noteData) => noteApi.post('/', noteData);
export const updateNote = (id, noteData) => noteApi.put(`/${id}`, noteData);
export const deleteNote = (id) => noteApi.delete(`/${id}`);