import { BiCheck } from "react-icons/bi";
import { CgClose } from "react-icons/cg";

interface props {
    checked: boolean;
    check?: any, 
    label?: string;
    id?: string;
    disabled?: boolean;
    className?: string;
    labelClassName?: string;
    iconSize?: number
}


export default function CheckBoxInput({ checked,
    className = "",
    check,
    label,
    id,
    disabled = false,
    labelClassName = "",
    iconSize = 15
}: props) {
    return (
        <div className="flex items-center gap-2" id={id}>
            <div onClick={disabled ? null : check} className={`w-5 hover:cursor-pointer aspect-square flex justify-center items-center border border-icon rounded-sm ${disabled ? "bg-gray-200!" : checked ? "bg-foreground border-primary" : "bg-transparent"} ${className}`}>
                {!disabled && checked && <BiCheck size={iconSize} className="text-white" />}
                {disabled && <CgClose size={iconSize} />}
            </div>
            <p className={`text-secText sora-medium text-sm ${labelClassName}`}>{label}</p>
        </div>
    )
}