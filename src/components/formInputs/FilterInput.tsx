import { useState } from "react";

interface textInputInterface {
    initialValue?: string;
    label?: string;
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
    leftIcon?: any;
    name?: string;
    data?: any;
}

export default function FilterInput(props: textInputInterface) {
    const { value, leftIcon, initialValue, data } = props;
    const [isOpen, setIsOpen] = useState(false)

    return (
        <div className="select-none relative w-full flex flex-col gap-y-2">
            <div
                role="btn"
                onClick={() => setIsOpen(!isOpen)}
                className="w-full bg-input border flex items-center gap-x-2 border-inputBorder drop-shadow-sm rounded-xl px-4 py-2.5 hover:cursor-pointer"
            >
                {leftIcon}
                <p className="text-[#344054] text-sm inter-medium text-nowrap">{initialValue && !value ? initialValue : value}</p>
            </div>
            {
                isOpen &&
                <div className="absolute top-[110%] w-full drop-shadow bg-white z-10 rounded-xl p-3">
                    {
                        data?.map((item: any) => (
                            <p key={item.id} className="text-sm hover:bg-[#EAECF0] py-1.5 px-1.5 rounded-md hover:cursor-pointer">{item.name}</p>
                        ))
                    }
                </div>
            }
        </div>
    )
}