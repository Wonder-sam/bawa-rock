import dayjs from "dayjs";
import { createContext, useCallback, useContext, useEffect, useState, type Dispatch, type SetStateAction } from "react";
import AuthController from "../controllers/AuthController";
import { ToastContext } from "./ToastContext";

interface userValues {
    isAuthenticated: boolean;
    setIsAuthenticated: Dispatch<SetStateAction<boolean>>;
    userData: any;
    setUserData: Dispatch<SetStateAction<any>>;
    loadUser: any;
    signOut: any;
}
interface tokenValues {
    token: string;
    expiresAt: string;
    setToken: Dispatch<SetStateAction<string>>;
    setExpiresAt: Dispatch<SetStateAction<string>>;
}


export const AuthContext = createContext<userValues>({
    isAuthenticated: false,
    setIsAuthenticated: () => { },
    userData: {},
    setUserData: () => { },
    loadUser: () => { },
    signOut: () => { },
})
export const TokenContext = createContext<tokenValues>({
    token: "",
    setToken: () => { },
    expiresAt: "",
    setExpiresAt: () => { },
})

export default function AuthContextProvider({ children }: any) {
    const authController = new AuthController();
    const [isAuthenticated, setIsAuthenticated] = useState(false)
    const [token, setToken] = useState("")
    const [expiresAt, setExpiresAt] = useState("")
    const [userData, setUserData] = useState(null)
    const { showToast } = useContext(ToastContext)


    const signOut = async () => {
        try {
            localStorage.removeItem("bdrock_token");
            setToken("")
            //  AsyncStorage.removeItem("user");
            // setUser(null)
            localStorage.removeItem("token_expires_at");
            setExpiresAt('')
        }
        catch (err) {
            console.log(err)
        }
    }




    const loadUser = useCallback(async () => {
        try {
            let storedToken = localStorage.getItem("bdrock_token")
            if (storedToken !== "" && storedToken !== null && storedToken !== undefined) {
                setToken(storedToken || "")
                let currentDate: any = new Date();
                setIsAuthenticated(true)
                let expiresAt = localStorage.getItem("token_expires_at");
                let tokenDate: any = dayjs(parseInt(expiresAt || "0") * 1000)
                if (expiresAt === "") {
                    localStorage.setItem("bdrock_token", "");
                    setToken("")
                    window.location.href = "http://" + window.location.host
                }
                else if ((tokenDate - currentDate) < 0) {
                    localStorage.setItem("bdrock_token", "");
                    setToken("")
                    window.location.href = "http://" + window.location.host
                }
                else {
                    setIsAuthenticated(true)
                }
            }
            else {
                setIsAuthenticated(false)
                localStorage.setItem("bdrock_token", token);
                localStorage.setItem("token_expires_at", "");
                // if (window.location.href?.includes("/admin")) {
                //     // console.log("http://" + window.location.host+window.location.pathname)
                //     window.location.href = "http://" + window.location.host + "/"
                // }
                // if (window.location.href !== "http://" + window.location.host + "/") {
                //     window.location.href = "http://" + window.location.host
                // }
            }
        }
        catch (err) {
            // console.log(err)
            throw false
        }

    }, [])

    useEffect(() => {
        loadUser();
    }, [token])

    useEffect(() => {
        let storedToken = localStorage.getItem('bdrock_token')
        if (storedToken !== "" && storedToken !== null && storedToken !== undefined) {
            authController.getProfile().then((res: any) => {
                setUserData(res)
            })
                .catch((error: any) => {
                    console.log(error)
                    console.log(error?.response?.status)
                    if (error?.response?.status) {
                        showToast({ message: "Session expired. Login again" }, "Authentication", signOut())
                    }
                })
        }
    }, [token])


    return (
        <TokenContext.Provider value={{ token, setToken, expiresAt, setExpiresAt }}>
            <AuthContext.Provider value={{ signOut, isAuthenticated, userData, setUserData, setIsAuthenticated, loadUser }}>
                {children}
            </AuthContext.Provider>
        </TokenContext.Provider>
    )
}
