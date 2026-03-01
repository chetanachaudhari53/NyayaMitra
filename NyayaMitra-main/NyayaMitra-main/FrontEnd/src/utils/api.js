import axios from "axios";

// Use relative URLs for Vite dev server proxy
const baseURL = import.meta.env.MODE === 'development' ? '/api' : 'http://localhost:3000';

const api = axios.create({
  baseURL,
  withCredentials: true, // Important for sending/receiving cookies
  timeout: 60000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
});

// Add request interceptor to include auth token if available
api.interceptors.request.use(
  config => {
    // Log requests in development
    if (import.meta.env.DEV) {
      console.log(`API Request: ${config.method.toUpperCase()} ${config.url}`);
    }
    return config;
  },
  error => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  }
);

// Add response interceptor for better error handling
api.interceptors.response.use(
  response => {
    // Log successful responses in development
    if (import.meta.env.DEV) {
      console.log(`API Response: ${response.status} ${response.config.url}`);
    }
    return response;
  },
  error => {
    // Handle different types of errors
    if (error.code === 'ERR_NETWORK' || error.code === 'ECONNREFUSED') {
      console.error('Cannot reach backend. Make sure:');
      console.error('1. Backend is running: npm start (in Backend folder)');
      console.error('2. Port 3000 is available');
      console.error('3. MongoDB is running');
    } 
    else if (error.response) {
      // Server responded with an error status
      console.error(`API Error ${error.response.status}:`, error.response.data);
      
      // Handle authentication errors
      if (error.response.status === 401) {
        console.error('Authentication error - you may need to log in again');
        
        // Only redirect if we're not already on the login page
        if (!window.location.pathname.includes('/login')) {
          // Don't redirect during login process
          const isLoginRequest = error.config.url.includes('/login');
          if (!isLoginRequest) {
            console.log('Redirecting to login due to authentication error');
          }
        }
      }
    } 
    else {
      console.error('API Error:', error.message);
    }
    
    return Promise.reject(error);
  }
);

export default api;
