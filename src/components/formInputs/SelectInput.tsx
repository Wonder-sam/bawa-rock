import { useEffect, useRef } from "react";

type textInputInterface = React.SelectHTMLAttributes<HTMLSelectElement> & {
    label?: string;
    errorText?: string;
    placeholder?: string;
    data?: any;
    disabled?: boolean;
    wrapperClassName?: string;
    rightIcon?: any;
    leftIcon?: any;
    coordinates?: any[];
}

export default function SelectInput(props: textInputInterface) {
    const {
        label,
        errorText,
        data,
        placeholder,
        wrapperClassName = "",
        rightIcon,
        leftIcon,
        coordinates = [],
        ...rest
    } = props;

    const inputRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (inputRef.current) {
            const rect = inputRef.current.getBoundingClientRect();
            coordinates.push({ top: rect.top, name: rest.name })
        }
    }, []);

    return (
        <div className={`w-full flex flex-col gap-y-1 ${wrapperClassName}`} ref={inputRef}>
            {
                label &&
                <p className="capitalize sora-regular text-xs text-secondary">{label}</p>
            }
            <div className="w-full relative">
                <div className="absolute top-[50%] left-2 -translate-y-[50%] z-10">
                    {leftIcon}
                </div>
                <select
                    {...rest}
                    className={`w-full border rounded-md text-xs sora-regular pl-3 py-1.5 ${rest.disabled ? "bg-gray-200/30" : "bg-input"} ${errorText ? "border-red-500" : "border-inputBorder"} placeholder:text-sm placeholder:text-[#B3B3B3] focus:outline-1 focus:outline-icon ${leftIcon && "pl-10!"} ${rest.className}`}

                >
                    <option value="" disabled>{placeholder || "Select option"}</option>
                    {
                        data?.map((item: any, index: number) => (
                            <option key={index} value={item.id}>{item.name}</option>
                        ))
                    }
                </select>
                <div className="absolute top-[50%] right-3 -translate-y-[50%] z-10">
                    {rightIcon}
                </div>
            </div>
            {
                errorText &&
                <p className="text-red-600 text-xs">{errorText}</p>
            }
        </div>
    )
}