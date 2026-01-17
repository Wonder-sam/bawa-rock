// import { useNavigate } from "react-router";
import BreadCrumbs from "../../../components/BreadCrumb";
import TextInput from "../../../components/formInputs/TextInput";
import CustomButton from "../../../components/formInputs/CustomButton";
import { Formik, type FormikProps } from "formik";
import { useRef, useState } from "react";
import { agentCreateSchema, type agentInterface } from "../../../validationSchemas/AgentSchema";
import SelectInput from "../../../components/formInputs/SelectInput";

export default function NewAgent() {
    // const navigate = useNavigate();
    const formRef = useRef<FormikProps<agentInterface>>(null)
    const contentRef = useRef<HTMLDivElement>(null)
    const [coordinates] = useState<any[]>([])
    const formData: agentInterface = {
        supplier_id: "",
        first_name: "",
        surname: "",
        other_names: "",
        email: "",
        active_status: "pending",
        license_id: "",
        role: "",
        id_type: "",
        id_num: "",
        created_by: ""
    }

    const touchAll = (value: any): any => {
        if (Array.isArray(value)) {
            return value.map(touchAll);
        }

        if (typeof value === 'object' && value !== null) {
            return Object.keys(value).reduce((acc, key) => {
                acc[key] = touchAll(value[key]);
                return acc;
            }, {} as any);
        }

        return true;
    };
    return (
        <div className="w-full flex flex-col gap-5">
            <BreadCrumbs
                paths={[
                    {
                        title: "Agents",
                        route: "/admin/suppliers-agents",
                        style: "text-secondary"
                    },
                    {
                        title: "New",
                        route: "#"
                    }
                ]}
            />
            <div ref={contentRef} className="w-full bg-background p-5 rounded-xl flex flex-col gap-5">
                <p className="uppercase sora-medium text-base">Agent Information</p>
                <Formik
                    innerRef={formRef}
                    initialValues={formData}
                    validationSchema={agentCreateSchema}
                    onSubmit={(values, { setSubmitting, resetForm }) => {

                        console.log(values)
                        setSubmitting(false)
                        resetForm()
                    }}
                >
                    {({
                        values,
                        errors,
                        handleChange,
                        handleSubmit,
                        isSubmitting,
                        // setFieldValue,
                        touched,
                        // setFieldTouched,
                        handleBlur,
                        isValid,
                        setTouched,
                        validateForm
                    }) => (
                        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-5">
                            <div className="w-full grid grid-cols-3 gap-5">
                                <TextInput
                                    label="First Name"
                                    name="first_name"
                                    value={values.first_name}
                                    onFocus={handleBlur}
                                    errorText={touched?.first_name ? errors.first_name : undefined}
                                    onChange={handleChange}
                                    coordinates={coordinates}
                                />
                                <TextInput
                                    label="Last Name"
                                    name="surname"
                                    value={values.surname}
                                    onFocus={handleBlur}
                                    errorText={touched?.surname ? errors.surname : undefined}
                                    onChange={handleChange}
                                    coordinates={coordinates}
                                />
                                <TextInput
                                    label="Other Name(s)"
                                    name="other_names"
                                    value={values.other_names}
                                    onFocus={handleBlur}
                                    errorText={touched?.other_names ? errors.other_names : undefined}
                                    onChange={handleChange}
                                    coordinates={coordinates}
                                />
                                <TextInput
                                    label="Email"
                                    name="email"
                                    value={values.email}
                                    onFocus={handleBlur}
                                    errorText={touched?.email ? errors.email : undefined}
                                    onChange={handleChange}
                                    coordinates={coordinates}
                                />
                                <TextInput
                                    label="Role"
                                    name="role"
                                    value={values.role}
                                    onFocus={handleBlur}
                                    errorText={touched?.role ? errors.role : undefined}
                                    onChange={handleChange}
                                    coordinates={coordinates}
                                />

                                <SelectInput
                                    label="ID Type"
                                    name="id_type"
                                    value={values.id_type}
                                    onFocus={handleBlur}
                                    errorText={touched?.id_type ? errors.id_type : undefined}
                                    onChange={handleChange}
                                    coordinates={coordinates}
                                />
                                <TextInput
                                    label="ID No"
                                    name="id_num"
                                    value={values.id_num}
                                    onFocus={handleBlur}
                                    errorText={touched?.id_num ? errors.id_num : undefined}
                                    onChange={handleChange}
                                    coordinates={coordinates}
                                />
                                <TextInput
                                    label="License ID"
                                    name="license_id"
                                    value={values.license_id}
                                    onFocus={handleBlur}
                                    errorText={touched?.license_id ? errors.license_id : undefined}
                                    onChange={handleChange}
                                    coordinates={coordinates}
                                />
                                <SelectInput
                                    label="Supplier ID"
                                    name="supplier_id"
                                    value={values.supplier_id}
                                    onFocus={handleBlur}
                                    errorText={touched?.supplier_id ? errors.supplier_id : undefined}
                                    onChange={handleChange}
                                    coordinates={coordinates}
                                />
                            </div>
                            <CustomButton
                                title="Submit"
                                className="w-fit! self-end"
                                disabled={isSubmitting}
                                onClick={() => {
                                    setTouched(touchAll(values))
                                    validateForm();
                                    console.log(values)
                                    let allErrors = Object.keys(errors)
                                    console.log(errors)
                                    let targetError = allErrors[0]
                                    !isValid &&
                                        contentRef.current!.scrollTo({
                                            top: coordinates.find((el) => el.name === targetError)?.top,
                                        })
                                }
                                }
                            />
                        </form>
                    )}
                </Formik>
            </div>
        </div>
    )
}