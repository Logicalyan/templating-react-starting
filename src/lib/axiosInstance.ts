import axios from "axios";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
<<<<<<< HEAD:src/api/axiosInstance.ts
  // withCredentials: true,
=======
  headers: {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*'
  }
>>>>>>> ec08592b689b3bd5df46302db539207e98654430:src/lib/axiosInstance.ts
});

export default axiosInstance;
