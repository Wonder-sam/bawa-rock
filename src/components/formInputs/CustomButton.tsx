
interface buttonInterface {
    type?: "button" | "submit" | "reset" | undefined;
    title: string;
    leftIcon?: any;
    disabled?: boolean;
    textClassName?: string;
    className?: string;
    onClick?: (e:any) => void
}

export default function CustomButton(props: buttonInterface) {
    const { title, onClick, type = 'button', leftIcon, disabled = false, className="", textClassName = '' } = props;

    return (
        <button type={type} onClick={onClick} disabled={disabled} className={`flex w-full justify-center items-center bg-primary py-2.5 px-5 text-white rounded-sm gap-x-3 ${className}`}>
            {leftIcon}
            <p className={`block text-xs sora-regular ${textClassName}`}>{title}</p>
        </button>
    )
}