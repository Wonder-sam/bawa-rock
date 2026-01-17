import { BiChevronLeft, BiChevronRight, BiSort } from "react-icons/bi";

interface headerInterface {
    title: string;
    id: string;
    isSortable: boolean,
    style?: string
}

interface props {
    headers?: headerInterface[],
    className?: string;
}

export function CustomTable({ children, data = [] }: { data?: any[], children: React.ReactNode }) {
    return (
        <div className="rounded-xl bg-foreground overflow-hidden">
            <table className="w-full border table-auto border-border border-collapse h-44">
                {children}
            </table>
            <CustomTableFooter
                data={data}
            />
        </div>
    );
}

export function CustomTableHeaders({ headers = [], className = "" }: props) {
    return (
        <thead className={className}>
            <tr className="">
                {
                    headers.map((item, index) => (
                        <th
                            key={index}
                            className={`py-3 text-sm text-left px-2 border border-border ${item.style} `}
                        >
                            <div className="flex items-center justify-between gap-x-2">
                                <span className="sora-semiBold text-secondary uppercase text-xs">
                                    {item.title}
                                </span>

                                {item.isSortable && <BiSort className="text-whiteText" />}
                            </div>
                        </th>
                    ))
                }
            </tr>
        </thead>
    );
}

export function CustomTableBody({ children, className = "" }: any) {
    return (
        <tbody className={`w-full ${className}`}>
            {children}
        </tbody>
    )
}

export function CustomTableRow({ children, className = "", onClick }: any) {
    return (
        <tr className={`hover:bg-card-hover hover:cursor-pointer ${className}`} onClick={onClick}>
            {children}
        </tr>
    )
}

export function CustomTableData({ data, className, textClassName, onClick }: any) {
    return (
        <td className={`gap-x-2 py-3 px-2 text-xs border border-border ${className}`} onClick={() => onClick ? onClick() : null}>
            <p className={`sora-regular text-text ${textClassName}`}>{data}</p>
        </td>
    )
}

export function CustomTableFooter({ data = [] }: any) {
    return (
        <div className="w-full flex bg-transparent items-center justify-between gap-x-2 px-2 py-3 text-sm border border-border overflow-hidden">
            <p className={`sora-regular text-text`}>Showing 1 to {data.length % 50} of {data.length} entries</p>
            <div className="w-32 flex items-center px-2 gap-x-8">
                <BiChevronLeft className="text-xl text-text shrink-0" />
                <div className="w-fit flex gap-x-8 items-center overflow-x-scroll scroll-hidden">
                    {
                        Array.from({ length: data?.length }).map((_, index) => (
                            <div key={index}>
                                <p className="shrink-0 text-text">{index + 1}</p>
                            </div>
                        ))
                    }
                </div>
                <BiChevronRight className="text-xl text-text shrink-0" />
            </div>
        </div>
    )
}