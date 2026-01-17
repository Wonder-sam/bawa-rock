import { Formik, type FormikProps } from "formik";
import { useRef } from "react";
import TextArea from "../formInputs/TextArea";
import { reasonSchema, type reasonInterface } from "../../validationSchemas/LoginSchema";
import PageHeader from "../PageHeader";
import CustomButtonOutline from "../formInputs/CustomButtonOutline";
import CustomButton from "../formInputs/CustomButton";
import { IoCloseCircle } from "react-icons/io5";
// import { ToastContext } from "../../../../contexts/ToastContext";

interface props {
    action?: any;
    visible?: boolean;
    close?: any;
    message?: string;
    id: string;
}

export default function DeclineReasonModal({ visible, close, action, id, message = "Are you sure you want to proceed?" }: props) {
    const formRef = useRef<FormikProps<reasonInterface>>(null)

    const formData: reasonInterface = {
        reject_reason: "",
    }

    const handleClose = (e: any) => {
        e.preventDefault();
        e.stopPropagation();
        close();
    }

    return (
        visible &&
        <div onClick={handleClose} className="w-full h-full flex justify-center items-center fixed top-0 left-0 bg-[#00000033] backdrop-blur-xs z-40">
            <Formik
                innerRef={formRef}
                initialValues={formData}
                validationSchema={reasonSchema}
                onSubmit={(values) => {
                    console.log(values)
                    if (action) {
                        action(id, values.reject_reason)
                    }
                }}
            >
                {({ values, handleChange, touched, setFieldTouched, errors, handleSubmit }) => (
                    <div onClick={(e) => { e.preventDefault(); e.stopPropagation(); }} className="flex flex-col gap-y-8 bg-white w-[40%] rounded-md max-h-[90vh] overflow-hidden">
                        <div className="border-b border-[#D4D4D4] px-5 py-5 sticky top-0 bg-white z-20">
                            <PageHeader
                                title="Rejection"
                                subTitle="Rejection reason"
                            />
                            <IoCloseCircle
                                className="text-[#B4B4B4] absolute top-[50%] -translate-y-[50%] right-5 text-2xl z-20"
                                onClick={close}
                            />
                        </div>
                        <div className="flex flex-col gap-y-8 px-12 h-full overflow-y-scroll text-text">
                            <div className="flex flex-col gap-y-4 pb-8">
                                <p>{message}</p>
                                <TextArea
                                    label="Reason"
                                    name="reject_reason"
                                    value={values.reject_reason}
                                    onChange={handleChange}
                                    onChangeCapture={() => setFieldTouched("reject_reason", true, true)}
                                    errorText={touched.reject_reason && errors.reject_reason ? errors.reject_reason : undefined}
                                />
                            </div>
                            <div className="w-full flex gap-x-10 pb-5 px-10">
                                <CustomButtonOutline
                                    title="Cancel"
                                    onClick={() => close()}
                                />
                                <CustomButton
                                    title="Confirm"
                                    onClick={() => handleSubmit()}
                                />
                            </div>
                        </div>
                    </div>
                )}
            </Formik>
        </div>
    )
}