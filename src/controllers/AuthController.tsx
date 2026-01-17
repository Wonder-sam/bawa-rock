import AuthService from '../services/AuthServices';
import type { loginInterface } from '../validationSchemas/LoginSchema';
import useOnlineStatus from './NetworkController';


class AuthController {
    private authService;
    private isOnline;


    constructor() {
        this.authService = new AuthService()
        this.isOnline = useOnlineStatus();
    };


    public login = async (data: loginInterface) => {
        try {
            if (this.isOnline === true) {
                return this.authService.userLogin(data);
            }
            else {
                throw ("No connection")
            }
        }
        catch (error) {
            throw error
        }
    }


    public getProfile = async () => {
        try {
            if (this.isOnline === true) {
                const res: any = await this.authService.userProfile();
                return res?.data;
            }
            else {
                let storedUser = localStorage.getItem("user")
                if (storedUser !== "" && storedUser !== null)
                    return JSON.parse(storedUser)
                else
                    return null
            }
        }
        catch (error) {
            throw error
        }
    }

     public updateUser= async (data: any) => {
        try {
            if (this.isOnline === true) {
                return this.authService.userUpdate(data);
            }
            else {
                throw ("No connection")
            }
        }
        catch (error) {
            throw error
        }
    }
}

export default AuthController;