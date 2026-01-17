import * as Yup from 'yup';

export const assetCreateSchema = Yup.object().shape({
    name: Yup.string().matches(/^[\p{L}\p{Emoji}\s'\u2018\u2019\-]+$/u, 'No special characters allowed')
        .min(2, 'Too Short!').max(50, 'Too Long!').min(2, 'Too Short!')
        .max(50, 'Too Long!')
        .test("surname", "Scripts not allowed", (value: any) => {
            return !/(<|>|script|onerror|onload|javascript:)/i.test(value)
        }).required('Required'),
    description: Yup.string().matches(/^[\p{L}\p{Emoji}\s'\u2018\u2019\-]+$/u, 'No special characters allowed')
        .min(2, 'Too Short!').max(50, 'Too Long!').min(2, 'Too Short!')
        .max(50, 'Too Long!')
        .test("other_names", "Scripts not allowed", (value: any) => {
            return !/(<|>|script|onerror|onload|javascript:)/i.test(value)
        }).required('Required'),
    // phone_no: Yup.string().max(13, "Invalid phone number").required('Required'),
    asset_tag: Yup.string().required('Required'),
    category_id: Yup.string().required("Required"),
    purchase_date: Yup.string().required('Required'),
    location: Yup.string().required('Required'),
    custodian_id: Yup.string().required('Required'),
    created_by: Yup.string().required('Required'),
    active_status: Yup.string().required('Required').default("pending"),
   purchase_cost: Yup.number().typeError("Please enter a valid number").min(1,"Minimum amount allowed is 1").max(99999999, "Maximum amount allowed is 99,999,999").required('Required'),
    current_value: Yup.number().typeError("Please enter a valid number").min(1,"Minimum amount allowed is 1").max(99999999, "Maximum amount allowed is 99,999,999").required('Required'),
});


export interface assetInterface {
    asset_tag: string;
    name: string;
    description: string;
    category_id: string;
    purchase_date: string;
    purchase_cost: 0,
    current_value: 0,
    location: string;
    custodian_id: string;
    created_by: string;
    active_status: string;
}