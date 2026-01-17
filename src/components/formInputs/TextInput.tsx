import type React from "react";
import { useEffect, useRef } from "react";

type textInputInterface = React.InputHTMLAttributes<HTMLInputElement> & {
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

export default function TextInput(props: textInputInterface) {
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
                <p className="sora-regular text-xs text-secondary">{label}</p>
            }
            <div className="w-full relative">
                <div className="absolute top-[50%] left-2 -translate-y-[50%] z-10">
                    {leftIcon}
                </div>
                <input
                    {...rest}
                    className={`w-full border rounded-md pl-3 py-2 sora-regular text-xs ${rest.disabled ? "bg-gray-200/30" : "bg-input"} ${errorText ? "border-red-500" : "border-inputBorder"} placeholder:text-sm placeholder:text-[#B3B3B3] focus:outline-1 focus:outline-border focus:bg-input ${leftIcon && "pl-10!"} ${rest.className}`}
                    type={inputType}
                    onKeyDown={(e) => {
                        if (e.code === "Enter") {
                            rest.onSubmit ? rest.onSubmit(e) : null;
                        }
                    }}
                />
                <div className="absolute top-[50%] right-3 -translate-y-[50%] z-10">
                    {rightIcon}
                </div>
            </div>
            {
                (errorText || footerText) &&
                <div className="flex justify-between">
                    {
                        errorText &&
                        <p className="text-red-600 text-[10px] sora-regular">{errorText}</p>
                    }
                    {
                        footerText &&
                        <p role="button" onClick={onFooterClick} className={`text-[10px] sora-regular ${footerClassName}`}>{footerText}</p>
                    }
                </div>
            }
        </div>
    )
}