import axiosInstance from "../config/AxiosConfig";
import type { agentInterface } from "../validationSchemas/AgentSchema";
import type { supplierInterface } from "../validationSchemas/SupplierSchema";

export const addSupplier = (data: supplierInterface) => {
    return new Promise(async (resolve, reject) => {
        try {
            const instance = await axiosInstance("suppliers");
            const res: any = await instance.post("/", data);
            const responseData = res.data;
            if (res?.status === 200) {
                resolve(responseData)
            }
            else {
                reject(responseData?.message)
            }
        }
        catch (error: any) {
            reject(error);
        }
    });
}

export const getSuppliers = (data: any) => {
    return new Promise(async (resolve, reject) => {
        try {
            const instance = await axiosInstance("v1/suppliers");
            const res: any = await instance.get(`?page=${data?.page}`);
            const responseData = res.data;
            if (res?.status === 200) {
                resolve(responseData)
            }
            else {
                reject(responseData?.message)
            }
        }
        catch (error: any) {
            reject(error);
        }
    });
}

export const getSupplier = (id: string) => {
    return new Promise(async (resolve, reject) => {
        try {
            const instance = await axiosInstance("v1/suppliers");
            const res: any = await instance.get(`/${id}`);
            const responseData = res.data;
            if (res?.status === 200) {
                resolve(responseData)
            }
            else {
                reject(responseData?.message)
            }
        }
        catch (error: any) {
            reject(error);
        }
    });
}

export const getSupplierBySearch = (title: string) => {
    return new Promise(async (resolve, reject) => {
        try {
            const instance = await axiosInstance("v1/suppliers");
            const res: any = await instance.get(`/search/${title}`);
            const responseData = res.data;
            if (res.status === 200) {
                resolve(responseData)
            }
            else {
                reject(responseData?.message)
            }
        }
        catch (err: any) {
            // console.log(err)
            reject(err.response?.data?.message)
        }
    })
}


export const addSupplierAgent = (data: agentInterface) => {
    return new Promise(async (resolve, reject) => {
        try {
            const instance = await axiosInstance("suppliers");
            const res: any = await instance.post(`/${data?.supplier_id}/agents`, data);
            const responseData = res.data;
            if (res?.status === 200) {
                resolve(responseData)
            }
            else {
                reject(responseData?.message)
            }
        }
        catch (error: any) {
            reject(error);
        }
    });
}

export const getSupplierAgents = (data: any) => {
    return new Promise(async (resolve, reject) => {
        try {
            const instance = await axiosInstance("v1/suppliers");
            const res: any = await instance.get(`/agents?page=${data?.page}`);
            const responseData = res.data;
            if (res?.status === 200) {
                resolve(responseData)
            }
            else {
                reject(responseData?.message)
            }
        }
        catch (error: any) {
            reject(error);
        }
    });
}

export const getSupplierAgent = (id: string) => {
    return new Promise(async (resolve, reject) => {
        try {
            const instance = await axiosInstance("v1/suppliers");
            const res: any = await instance.get(`/agents/${id}`);
            const responseData = res.data;
            if (res?.status === 200) {
                resolve(responseData)
            }
            else {
                reject(responseData?.message)
            }
        }
        catch (error: any) {
            reject(error);
        }
    });
}





export const responseToSupplierRequest = (id: string, data: any) => {
    return new Promise(async (resolve, reject) => {
        try {
            const instance = await axiosInstance("v1/suppliers");
            const response: any = await instance.put(`/${id}/astatus`, data);
            if (response.status === 200) {
                resolve(response.data)
            }
            reject(response.data?.message)
        }
        catch (error) {
            console.log(error)
            reject("Something went wrong")
        }
    })
}


export const addTrackstoSupplier = (id: string, data: any) => {
    return new Promise(async (resolve, reject) => {
        try {
            const instance = await axiosInstance("v1/suppliers");
            const res: any = await instance.post(`/${id}/tracks`, data);
            const responseData = res.data;
            if (res?.status === 200) {
                resolve(responseData)
            }
            else {
                reject(responseData?.message)
            }
        }
        catch (error: any) {
            reject(error);
        }
    });
}


