import axios from "axios";

const api = axios.create({
    baseURL : "https://api.freeapi.app/api/v1",
    headers:{
        "Content-Type": "application/json",
    }
});

api.interceptors.request.use(
    (config)=>{
        const token="sfdf";
        console.log(token);
        
        if (token) {
            config.headers.Authorization = token
        }
        return config;
    },

    (err)=>{
        return Promise.reject(err);
    }
);

export const logReg = {
    log:async ()=>{
        const res = await api.post("/users/login");
        return res.data;
    },
    reg : async ()=>{
        const res = await api.post("/users/register");
        return res.data;
    },
}