import * as Yup from 'yup';

export const supplierCreateSchema = Yup.object().shape({
    name: Yup.string().matches(/^[\p{L}\p{Emoji}\s'\u2018\u2019\-]+$/u, 'No special characters allowed')
        .min(2, 'Too Short!').max(50, 'Too Long!').min(2, 'Too Short!')
        .max(50, 'Too Long!')
        .test("name", "Scripts not allowed", (value: any) => {
            return !/(<|>|script|onerror|onload|javascript:)/i.test(value)
        }).required('Required'),
    phone_no: Yup.string().max(13, "Invalid phone number").required('Required'),
    description: Yup.string().matches(/^[\p{L}\p{Emoji}\s'\u2018\u2019\-]+$/u, 'No special characters allowed')
        .min(2, 'Too Short!').max(50, 'Too Long!').min(2, 'Too Short!')
        .max(50, 'Too Long!')
        .test("address", "Scripts not allowed", (value: any) => {
            return !/(<|>|script|onerror|onload|javascript:)/i.test(value)
        }).required('Required'),
    address: Yup.string().matches(/^[\p{L}\p{Emoji}\s'\u2018\u2019\-]+$/u, 'No special characters allowed')
        .min(2, 'Too Short!').max(50, 'Too Long!').min(2, 'Too Short!')
        .max(50, 'Too Long!')
        .test("address", "Scripts not allowed", (value: any) => {
            return !/(<|>|script|onerror|onload|javascript:)/i.test(value)
        }).required('Required'),
    email: Yup.string().email("Invalid email").required("Email is required"),
    company_reg_no: Yup.string().required('Required'),
    company_reg_docs: Yup.string().required('Required'),
    created_by: Yup.string().required('Required')
});


export interface supplierInterface {
    name: string;
    description: string;
    address: string;
    created_by: string;
    email: string;
    phone_no: string;
    company_reg_no: string;
    company_reg_docs: string;
    active_status: boolean;
    is_blacklisted: boolean;
}