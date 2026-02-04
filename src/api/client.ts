
import axios from 'axios';
import { getToken } from '../utils/token';

const authClient = axios.create();
const payClient = axios.create();

const API_KEY = process.env.EXPO_PUBLIC_API_KEY;
const AUTH_URL = process.env.EXPO_PUBLIC_API_URL_AUTH;
const PAY_URL = process.env.EXPO_PUBLIC_API_URL_PAY;

Object.assign(authClient.defaults, {
    baseURL: AUTH_URL,
    headers: {
        'X-API-KEY': API_KEY,
        'Content-Type': 'application/json',
    }
});

Object.assign(payClient.defaults, {
    baseURL: PAY_URL,
    headers: {
        'X-API-KEY': API_KEY,
        'Content-Type': 'application/json',
    }
});

const addTokenInterceptor = (client: any) => {
    client.interceptors.request.use(async (config: any) => {
        const token = await getToken();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    });
};

addTokenInterceptor(authClient);
addTokenInterceptor(payClient);

export { authClient, payClient };
