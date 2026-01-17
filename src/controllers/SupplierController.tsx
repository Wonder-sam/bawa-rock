import { addSupplier, addSupplierAgent, getSupplier, getSupplierAgent, getSupplierAgents, getSuppliers} from "../services/SupplierServices";
import type { agentInterface } from "../validationSchemas/AgentSchema";
import type { supplierInterface } from "../validationSchemas/SupplierSchema";
import useOnlineStatus from "./NetworkController";

class SupplierController {
    private isOnline;

    constructor() {
        this.isOnline = useOnlineStatus();
    };


    public getAll = async (data: any) => {
        try {
            if (this.isOnline === true) {
                return getSuppliers(data);
            }
            else {
                throw ("No connection")
            }
        }
        catch (error) {
            throw error
        }
    }

    public getSingle = async ( id: string) => {
        try {
            if (this.isOnline === true) {
                return getSupplier( id);
            }
            else {
                throw ("No connection")
            }
        }
        catch (error) {
            throw error
        }
    }

    public newSupplier = async (data: supplierInterface) => {
        try {
            if (this.isOnline === true) {
                return addSupplier(data);
            }
            else {
                throw ("No connection")
            }
        }
        catch (error) {
            throw error
        }
    }

    public getAllAgents = async (data: any) => {
        try {
            if (this.isOnline === true) {
                return getSupplierAgents(data);
            }
            else {
                throw ("No connection")
            }
        }
        catch (error) {
            throw error
        }
    }

    public getSingleAgent = async ( id: string) => {
        try {
            if (this.isOnline === true) {
                return getSupplierAgent( id);
            }
            else {
                throw ("No connection")
            }
        }
        catch (error) {
            throw error
        }
    }

    public newSupplierAgent = async (data: agentInterface) => {
        try {
            if (this.isOnline === true) {
                return addSupplierAgent(data);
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

export default SupplierController;