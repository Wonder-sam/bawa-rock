
interface buttonInterface {
    type?: "button" | "submit" | "reset" | undefined;
    title: string;
    leftIcon?: any;
    onClick?: () => void
    disabled?: boolean;
    textClassName?: string;
    className?: string;
}

export default function CustomButtonOutline(props: buttonInterface) {
    const { title, onClick, type = 'button', leftIcon, disabled = false, className = "", textClassName = '' } = props;

    return (
        <button type={type} disabled={disabled} onClick={onClick} className={`flex w-full justify-center items-center border border-primary py-2 px-8 text-primary rounded-lg gap-x-3 ${className}`}>
               {leftIcon}
            <p className={`text-xs sm:text-sm  font-sf-display-semibold ${textClassName}`}>{title}</p>
        </button>
    )
}