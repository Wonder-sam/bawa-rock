import { createContext, useState } from "react";
import { MdClose } from "react-icons/md";
import CustomButton from "../components/formInputs/CustomButton";

interface tokenValues {
    showToast: any;
    hideToast: any;
    visible: boolean;

}

export const ToastContext = createContext<tokenValues>({ showToast: () => { }, hideToast: () => { }, visible: false })

export default function ToastContextProvider({ children }: any) {
    const [toastData, setToastData] = useState<any>({})
    const [toastOtherData, setToastOtherData] = useState<any>()
    const [visible, setIsVisible] = useState(false)
    const [title, setTitle] = useState("")
    const [cusTtile, setCusTitle] = useState("")
    const [action, setAction] = useState<() => void>(() => { });

    const showToast = (data: any, otherData: any, title: string = "Error", buttonTitle="Okay", action: any = null,) => {
        setTitle(title)
        setToastData(data)
        setAction(() => action)
        setToastOtherData(otherData)
        setCusTitle(buttonTitle)
        setIsVisible(true)
    }

    const hideToast = () => {
        setIsVisible(false)
    }


    return (
        <ToastContext.Provider value={{ showToast, hideToast, visible }}>
            {
                visible &&
                <div onClick={() => setIsVisible(false)} className="w-full h-full flex justify-center items-center fixed top-0 left-0 bg-[#00000033] backdrop-blur-xs z-99999">
                    <div onClick={(e) => { e.preventDefault(); e.stopPropagation(); }} className="flex flex-col gap-y-5 bg-white w-[50%] xl:w-[40%] rounded-md max-h-[90vh] overflow-hidden shadow-lg pb-5">
                        <div className="border-b border-[#D4D4D4] px-5 py-4 sticky top-0 bg-white z-20">
                            <h2 className="text-2xl font-bold">{title}</h2>
                            <MdClose
                                className="text-[#B4B4B4] absolute top-[50%] -translate-y-[50%] right-5 text-2xl z-20"
                                onClick={() => {
                                    // typeof (action) === "function" && action()
                                    setIsVisible(false);
                                }}
                            />
                        </div>
                        {/* <p>By uploading content to GMX, I, the undersigned, hereby declare and affirm that:</p> */}
                        {

                            toastData === undefined || toastData === null ?
                                <p>Nothing to show</p>
                                :
                                <div className="px-7 flex flex-col">
                                    <p>{toastData?.message}</p>
                                    {
                                        toastOtherData &&
                                        <div>
                                            {
                                                typeof (toastOtherData) !== "string" && Object.keys(toastOtherData).map((item, index) => (
                                                    <p key={index}>{toastOtherData[item]}</p>
                                                ))
                                            }
                                            {
                                                typeof (toastOtherData) === "string" &&
                                                <p> {toastOtherData}</p>
                                            }

                                        </div>

                                    }
                                </div>
                        }
                        <div className="flex px-7 justify-end">
                            <CustomButton
                                title={cusTtile || "Okay"}
                                className="w-fit! py-1.5!"
                                onClick={() => {
                                    setIsVisible(false);
                                    typeof (action) === "function" && action()
                                }}
                            />
                        </div>
                    </div>
                </div>
            }
            {children}
        </ToastContext.Provider >
    );
}