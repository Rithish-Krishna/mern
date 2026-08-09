import axios from "axios";

const api = axios.create({
    baseURL:"http://localhost:5000/api",
});

api.interceptors.request.use((config)=>{
    const token = localStorage.getItem("token");
    if(token){
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

export default api;

// This creates a reusable Axios instance.

// Instead of writing this again and again everywhere:
// axios.post("http://localhost:5000/api/auth/login", data)

// you can do:
// api.post("/auth/login", data)
