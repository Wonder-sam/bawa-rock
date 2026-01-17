import * as Yup from 'yup';

export const agentCreateSchema = Yup.object().shape({
  first_name: Yup.string().matches(/^[\p{L}\p{Emoji}\s'\u2018\u2019\-]+$/u, 'No special characters allowed')
    .min(2, 'Too Short!').max(50, 'Too Long!').min(2, 'Too Short!')
    .max(50, 'Too Long!')
    .test("first_name", "Scripts not allowed", (value: any) => {
      return !/(<|>|script|onerror|onload|javascript:)/i.test(value)
    }).required('Required'),
  surname: Yup.string().matches(/^[\p{L}\p{Emoji}\s'\u2018\u2019\-]+$/u, 'No special characters allowed')
    .min(2, 'Too Short!').max(50, 'Too Long!').min(2, 'Too Short!')
    .max(50, 'Too Long!')
    .test("surname", "Scripts not allowed", (value: any) => {
      return !/(<|>|script|onerror|onload|javascript:)/i.test(value)
    }).required('Required'),
  other_names: Yup.string().matches(/^[\p{L}\p{Emoji}\s'\u2018\u2019\-]+$/u, 'No special characters allowed')
    .min(2, 'Too Short!').max(50, 'Too Long!').min(2, 'Too Short!')
    .max(50, 'Too Long!')
    .test("other_names", "Scripts not allowed", (value: any) => {
      return !/(<|>|script|onerror|onload|javascript:)/i.test(value)
    }).required('Required'),
  // phone_no: Yup.string().max(13, "Invalid phone number").required('Required'),
  role: Yup.string().required('Required'),
  email: Yup.string().email("Invalid email"),
  license_id: Yup.string().required('Required'),
  id_type: Yup.string().required('Required'),
  id_num: Yup.string().required('Required'),
  created_by: Yup.string().required('Required'),
  active_status: Yup.string().required('Required').default("pending")
});


export interface agentInterface {
  supplier_id: string;
  first_name: string;
  surname: string;
  other_names: string;
  email: string;
  active_status: string,
  license_id: string;
  role: string;
  id_type: string;
  id_num: string;
  created_by: string;
}