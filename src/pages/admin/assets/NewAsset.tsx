// import { useNavigate } from "react-router";
import BreadCrumbs from "../../../components/BreadCrumb";
import TextInput from "../../../components/formInputs/TextInput";
import CustomButton from "../../../components/formInputs/CustomButton";
import TextArea from "../../../components/formInputs/TextArea";
import { Formik, type FormikProps } from "formik";
import { useRef, useState } from "react";
import { assetCreateSchema, type assetInterface } from "../../../validationSchemas/AssetSchema";
import SelectInput from "../../../components/formInputs/SelectInput";

export default function NewAsset() {
    // const navigate = useNavigate();
    const formRef = useRef<FormikProps<assetInterface>>(null)
    const contentRef = useRef<HTMLDivElement>(null)
    const [coordinates] = useState<any[]>([])
    const formData: assetInterface = {
        asset_tag: "",
        name: "",
        description: "",
        category_id: "",
        purchase_date: "",
        purchase_cost: 0,
        current_value: 0,
        location: "",
        custodian_id: "",
        created_by: "",
        active_status: "active"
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
                        title: "Assets",
                        route: "/admin/assets",
                        style: "text-secondary"
                    },
                    {
                        title: "New",
                        route: "#"
                    }
                ]}
            />
            <div ref={contentRef} className="w-full bg-background p-5 rounded-xl flex flex-col gap-5">
                <p className="uppercase sora-medium text-base">Asset Information</p>
                <Formik
                    innerRef={formRef}
                    initialValues={formData}
                    validationSchema={assetCreateSchema}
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
                                        label="Name"
                                        name="name"
                                        value={values.name}
                                        onFocus={handleBlur}
                                        errorText={touched?.name ? errors.name : undefined}
                                        onChange={handleChange}
                                        coordinates={coordinates}
                                    />
                                    <TextInput
                                        label="Tag"
                                        name="asset_tag"
                                        value={values.asset_tag}
                                        onFocus={handleBlur}
                                        errorText={touched?.asset_tag ? errors.asset_tag : undefined}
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
                                <SelectInput
                                    label="Category"
                                    name="category_id"
                                    placeholder="Select option"
                                    value={values.category_id}
                                    onFocus={handleBlur}
                                    errorText={touched?.category_id ? errors.category_id : undefined}
                                    onChange={handleChange}
                                    coordinates={coordinates}
                                />
                                <TextInput
                                    label="Location"
                                    name="location"
                                    value={values.location}
                                    onFocus={handleBlur}
                                    errorText={touched?.location ? errors.location : undefined}
                                    onChange={handleChange}
                                    coordinates={coordinates}
                                />
                                <TextInput
                                    label="Custodian"
                                    name="custodian_id"
                                    value={values.custodian_id}
                                    onFocus={handleBlur}
                                    errorText={touched?.custodian_id ? errors.custodian_id : undefined}
                                    onChange={handleChange}
                                    coordinates={coordinates}
                                />
                                <TextInput
                                    label="Current Value"
                                    name="current_value"
                                    value={values.current_value}
                                    onFocus={handleBlur}
                                    errorText={touched?.current_value ? errors.current_value : undefined}
                                    onChange={handleChange}
                                    coordinates={coordinates}
                                />
                                <TextInput
                                    label="Purchase Cost"
                                    name="purchase_cost"
                                    value={values.purchase_cost}
                                    onFocus={handleBlur}
                                    errorText={touched?.purchase_cost ? errors.purchase_cost : undefined}
                                    onChange={handleChange}
                                    coordinates={coordinates}
                                />
                                <TextInput
                                    label="Purchase Date"
                                    inputType="date"
                                    name="purchase_date"
                                    value={values.purchase_date}
                                    onFocus={handleBlur}
                                    errorText={touched?.purchase_date ? errors.purchase_date : undefined}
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