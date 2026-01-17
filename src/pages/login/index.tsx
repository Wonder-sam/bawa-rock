import { useNavigate } from "react-router";
import CustomButton from "../../components/formInputs/CustomButton";
import TextInput from "../../components/formInputs/TextInput";
import { loginSchema, type loginInterface } from "../../validationSchemas/LoginSchema";
import { Formik } from "formik";
import { useContext, useEffect } from "react";
import { TokenContext } from "../../contexts/AuthContext";
import dayjs from "dayjs";
import AuthController from "../../controllers/AuthController";

export default function LoginPage() {
    const authController = new AuthController();
    const { setToken } = useContext(TokenContext)
    const navigate = useNavigate();

    const formData: loginInterface = {
        email: "",
        password: "",
    }

    useEffect(() => {
        let storedToken = localStorage.getItem("bdrock_token")
        if (storedToken !== "" && storedToken !== null && storedToken !== undefined) {
            let expiresAt = localStorage.getItem("token_expires_at");
            let tokenDate: any = dayjs(parseInt(expiresAt || "0") * 1000)
            let currentDate: any = new Date();
            if ((expiresAt !== "" && (tokenDate - currentDate) > 0) || expiresAt === "undefined") {
                navigate('/admin')
            }
        }
    }, [])

    return (
        <div className="w-full bg-[url('/miner.jpg')] backdrop-blur-md bg-no-repeat bg-center bg-cover h-screen overflow-hidden text-text">
            <div className="w-full h-full flex flex-col items-center justify-center bg-background backdrop-blur-lg">
                <Formik
                    initialValues={formData}
                    validationSchema={loginSchema}
                    onSubmit={(values, { setSubmitting }) => {
                        console.log(values);
                        authController.login(values).then((res: any) => {
                            console.log(res);
                            // appController.showSnack(res?.message);
                            setToken(res.access_token)
                            setSubmitting(false)
                            navigate(`/admin`)
                        })
                            .catch((error) => {
                                // appController.showSnack(error);
                                setSubmitting(false)
                                console.log(error)
                                navigate(`/admin`)
                            })

                    }}
                >
                    {({ values, errors, touched, setFieldTouched, handleSubmit, handleChange, isSubmitting }) => (
                        <form onSubmit={handleSubmit} className="w-[90%] md:w-[80%] lg:w-[60%] h-[70vh] flex items-center gap-y-10 border border-border shadow-lg rounded-xl overflow-hidden relative">
                            <div className="w-[0%] sm:w-[40%] lg:w-[50%] h-full flex flex-col gap-y-5 items-center">
                                <img src="/miner.jpg" className="w-full h-full object-cover" />
                            </div>
                            <div className="w-full h-full sm:w-[60%] lg:w-[50%] flex flex-col gap-y-5 justify-center bg-background items-center px-10">
                                <div className="sm:hidden absolute top-0 left-0 w-full h-[15%] flex flex-col gap-y-5 items-center">
                                    <img src="/miner.jpg" className="w-full h-full object-contain" />
                                </div>
                                <p className="sora-semiBold text-2xl text-muted">Login</p>
                                <div className="w-full flex flex-col gap-y-5 text-text2">
                                    <TextInput
                                        label="Email"
                                        placeholder="Enter your email"
                                        name="email"
                                        value={values.email}
                                        onChangeCapture={() => setFieldTouched("email", true, true)}
                                        onChange={handleChange}
                                        errorText={touched.email && errors.email ? errors?.email : undefined}
                                    />
                                    <TextInput
                                        label="Password"
                                        inputType="password"
                                        placeholder="Enter your password"
                                        name="password"
                                        value={values.password}
                                        onChangeCapture={() => setFieldTouched("password", true, true)}
                                        onChange={handleChange}
                                        errorText={touched.password && errors.password ? errors?.password : undefined}
                                    />
                                </div>
                                <CustomButton
                                    onClick={() => handleSubmit()}
                                    disabled={isSubmitting}
                                    title={isSubmitting ? "Logging in..." : "Log In"}
                                    textClassName="!text-md"
                                    className="mt-5!"
                                />
                                {/* <p className="text-sm">Already have an account? <Link to="/register" className="text-[#3D72B3]">Sign Up</Link></p> */}
                            </div>
                        </form>
                    )}
                </Formik>
            </div>
        </div>
    )
}