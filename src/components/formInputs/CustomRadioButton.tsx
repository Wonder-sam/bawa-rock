import { CgClose } from "react-icons/cg";


interface propsInterface {
    checked: boolean;
    check?: any,
    label?: string;
    id?: string;
    disabled?: boolean;
    className?: string;
    wrapperClassName?: string;
    textClassName?: string;
}


export default function CustomRadioButton({ checked, check, label, id, disabled = false, className = "", wrapperClassName = "", textClassName = "", }: propsInterface) {
    return (
        <div className={`flex items-center gap-2 ${wrapperClassName}`} id={id}>
            <div onClick={disabled ? null : check} className={`w-4 p-0.5 hover:cursor-pointer aspect-square flex justify-center items-center border border-icon rounded-full ${checked ? "bg-[#F6E9EB] border-black" : disabled ? "bg-gray-200" : "bg-foreground"} ${className}`}>
                {checked && <div className="bg-black w-full aspect-square rounded-full" />}
                {disabled && <CgClose size={10} />}
            </div>
            {
                label &&
                <p className={`text-[#1A1919] ${textClassName}`}>{label}</p>
            }
        </div>
    )
}