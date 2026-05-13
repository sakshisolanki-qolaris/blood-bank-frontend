import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:4000/api', // Matches your backend port
  withCredentials: true, // Crucial for sending and receiving cookies
});

export default api;