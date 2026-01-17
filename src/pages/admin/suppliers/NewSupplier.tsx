// import { useNavigate } from "react-router";
import BreadCrumbs from "../../../components/BreadCrumb";
import TextInput from "../../../components/formInputs/TextInput";
import CustomButton from "../../../components/formInputs/CustomButton";
import TextArea from "../../../components/formInputs/TextArea";
import { supplierCreateSchema, type supplierInterface } from "../../../validationSchemas/SupplierSchema";
import { Formik, type FormikProps } from "formik";
import { useRef, useState } from "react";

export default function NewSupplier() {
    // const navigate = useNavigate();
    const formRef = useRef<FormikProps<supplierInterface>>(null)
    const contentRef = useRef<HTMLDivElement>(null)
    const [coordinates] = useState<any[]>([])
    const formData: supplierInterface = {
        name: "",
        description: "",
        address: "",
        created_by: "",
        email: "",
        phone_no: "",
        company_reg_no: "",
        company_reg_docs: "",
        active_status: false,
        is_blacklisted: false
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
                        title: "Suppliers",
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
                <p className="uppercase sora-medium text-base">Supplier Information</p>
                <Formik
                    innerRef={formRef}
                    initialValues={formData}
                    validationSchema={supplierCreateSchema}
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
                                <div className="w-full col-span-full grid grid-cols-2 gap-5">
                                    <TextInput
                                        label="Company Registration Number"
                                        name="company_reg_no"
                                        value={values.company_reg_no}
                                        onFocus={handleBlur}
                                        errorText={touched?.company_reg_no ? errors.company_reg_no : undefined}
                                        onChange={handleChange}
                                        coordinates={coordinates}
                                    />
                                    <TextInput
                                        label="Company Name"
                                        name="name"
                                        value={values.name}
                                        onFocus={handleBlur}
                                        errorText={touched?.name ? errors.name : undefined}
                                        onChange={handleChange}
                                        coordinates={coordinates}
                                    />

                                </div>
                                <TextArea
                                    label="Description"
                                    name="description"
                                    value={values.description}
                                    onFocus={handleBlur}
                                    errorText={touched?.description ? errors.description : undefined}
                                    onChange={handleChange}
                                    coordinates={coordinates}
                                    wrapperClassName="col-span-full"
                                />
                                <TextInput
                                    label="Company Phone"
                                    name="phone_no"
                                    value={values.phone_no}
                                    onFocus={handleBlur}
                                    errorText={touched?.phone_no ? errors.phone_no : undefined}
                                    onChange={handleChange}
                                    coordinates={coordinates}
                                />
                                <TextInput
                                    label="Company Email"
                                    name="email"
                                    value={values.email}
                                    onFocus={handleBlur}
                                    errorText={touched?.email ? errors.email : undefined}
                                    onChange={handleChange}
                                    coordinates={coordinates}
                                />
                                <TextInput
                                    label="Company Address"
                                    name="address"
                                    value={values.address}
                                    onFocus={handleBlur}
                                    errorText={touched?.address ? errors.address : undefined}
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