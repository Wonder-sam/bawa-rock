import * as Yup from 'yup';

export const loginSchema = Yup.object().shape({
    email: Yup.string().required('Required'),
    password: Yup.string().required('Required'),
});


export interface loginInterface {
    email: string,
    password: string,
}




export const reasonSchema = Yup.object().shape({
    reject_reason: Yup.string().required('Required'),
});


export interface reasonInterface {
    reject_reason: string,
}