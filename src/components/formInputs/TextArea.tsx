import { useEffect, useRef } from "react";

type textInputInterface = React.InputHTMLAttributes<HTMLTextAreaElement> & {
    label?: string;
    inputType?: React.HTMLInputTypeAttribute | undefined;
    errorText?: string;
    footerText?: string;
    footerClassName?: string;
    wrapperClassName?: string;
    rightIcon?: any;
    leftIcon?: any;
    onFooterClick?: any;
    coordinates?: any[];
}

export default function TextArea(props: textInputInterface) {
    const {
        label,
        inputType,
        errorText,
        footerText,
        footerClassName,
        wrapperClassName = "",
        rightIcon,
        leftIcon,
        coordinates = [],
        onFooterClick,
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
                <p className="capitalize text-secondary">{label}</p>
            }
            <textarea
                {...rest}
                className={`w-full border rounded-md pl-3 py-1.5 ${rest.disabled ? "bg-gray-200/30" : "bg-input"} ${errorText ? "border-red-500" : "border-inputBorder"} placeholder:text-sm placeholder:text-[#B3B3B3] ${leftIcon && "pl-10!"} ${rest.className}`}
            />
            {
                errorText &&
                <p className="text-red-600 text-xs">{errorText}</p>
            }
        </div>
    )
}