interface props {
    title: string;
    subTitle: string;
    actions?: any;
    className?: string;
}


export default function PageHeader({ title, subTitle, actions, className="" }: props) {
    return (
        <div className={`w-full flex items-center justify-between ${className}`}>
            <div className="flex flex-col gap-y-1">
                <p className="text-heading sora-semiBold uppercase text-sm md:text-base lg:text-xl">{title}</p>
                <p className="text-secondary capitalize text-xs sora-regular">{subTitle}</p>
            </div>
            {
                actions &&
                actions
            }

        </div>
    )
}