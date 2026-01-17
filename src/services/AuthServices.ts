import axiosInstance from "../config/AxiosConfig"
import type { loginInterface } from "../validationSchemas/LoginSchema"

export default class AuthService {
    public userLogin = (data: loginInterface) => {
        return new Promise(async (resolve, reject) => {
            try {

                const instance = await axiosInstance("admin/auth");
                const res: any = await instance.post("/login", data);
                const responseData = res.data;
                if (res?.status === 200) {
                    localStorage.setItem("bdrock_token", responseData?.acccess_token)
                    localStorage.setItem("token_expires_at", responseData?.expiresAt?.toString());
                    resolve(responseData)
                }
                else {
                    reject(responseData?.message)
                }
            }
            catch (error: any) {
                reject(error)
            }
        })
    }

    public userProfile = () => {
        return new Promise(async (resolve, reject) => {
            try {
                const instance = await axiosInstance("v1/admin", 100000);
                const res: any = await instance.get("/profile");
                const responseData = res.data;
                if (res?.status === 200) {
                    resolve(responseData)
                }
                else {
                    reject(responseData?.message)
                }
            }
            catch (error: any) {
                reject(error)
            }
        })
    }


    public userUpdate = (data: any) => {
        return new Promise(async (resolve, reject) => {
            try {
                const instance = await axiosInstance("organizations", 10000);
                const res: any = await instance.put("/update", data);
                const responseData = res.data;
                console.log(res)
                if (res?.status === 200 && responseData.code === 2000) {
                    resolve(responseData)
                }
                else {
                    reject(responseData?.message)
                }
            }
            catch (error: any) {
                console.log(error)
                reject(error)
            }
        })
    }
}

