import axios from "axios";

export default async function axiosInstance(path: string, timeout?: number,) {
    const token = localStorage.getItem("bdrock_token");
    const instance = axios.create(
        {
            baseURL: `${import.meta.env.VITE_APP_BACKEND_URL}${path !== "" ? "/" + path : ""}`,
            timeout: timeout,
            headers: {
                "ngrok-skip-browser-warning": true,
                "Authorization": `Bearer ${token}`,
                // "Content-Type": "application/json"
            }
        }
    )

    return instance;

}