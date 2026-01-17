interface props {
    label: string;
    value: string;
    className?: string;
}

export default function LabelValue({ label, value, className }: props) {
    return (
        <div className={`w-full flex flex-col gap-1 ${className}`}>
            <p className="capitalize text-sm text-secondary sora-medium">{label}</p>
            <p className="text-secondary text-xs">{value}</p>
        </div>
    )
}