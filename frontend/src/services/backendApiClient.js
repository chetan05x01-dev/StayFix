import axios from 'axios';

// PHP backend base URL (XAMPP). Frontend Vite se PHP API call hoga.
const backendApi = axios.create({
  baseURL: 'http://localhost/stayfix-new/backend',
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
});

export default backendApi;
