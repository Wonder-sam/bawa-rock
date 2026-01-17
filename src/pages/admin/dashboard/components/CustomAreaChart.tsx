import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { useEffect, useRef, useState } from "react";
import FilterInput from "../../../../components/formInputs/FilterInput";
import { BiCalendar, BiDotsVertical } from "react-icons/bi";

export default function CustomAreaChart({ data, title = "" }: { data: any; title?: string }) {
    const chartRef = useRef<any>(null)
    const [charWidth, setChartWidth] = useState(0)

    const options = [
        {
            id: "daily",
            name: "Daily"
        },
        {
            id: "monthly",
            name: "Monthly"
        },
        {
            id: "yearly",
            name: "Yearly"
        }
    ]

    const renderCustomAxisTick = ({ x, y, payload }: any) => (
        <text x={x} y={y + 20} fill="#475467" textAnchor="middle" dy={-6} className="text-xs">{payload.value}</text>
    )

    useEffect(() => {
        setChartWidth(chartRef?.current?.clientWidth)
    }, [chartRef?.current?.clientWidth])

    return (
        <div ref={chartRef} className="w-full pt-6 pb-5 pr-6 flex flex-col gap-y-5 bg-background shadow-md rounded-xl border-[#EAECF0] ">
            <div className="px-6 w-full flex justify-between items-center">
                <p className="sora-medium text-lg">{title}</p>
                <div className="w-fit">
                    <div className="w-fit flex items-center gap-x-5">
                        <FilterInput
                            initialValue="Monthly"
                            data={options}
                            leftIcon={
                                <BiCalendar
                                    stroke="#344054"
                                />
                            }
                        />
                        <BiDotsVertical
                            className="hover:cursor-pointer"
                            stroke="#98A2B3"
                        />
                    </div>

                </div>
            </div>
            <AreaChart width={charWidth} height={280} data={data}
                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                    <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorPv" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#1f2933" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#1f2933" stopOpacity={0} />
                    </linearGradient>
                </defs>
                <XAxis
                    dataKey="name"
                    tick={renderCustomAxisTick}
                    tickLine={false}
                    strokeWidth={0.2}
                    fontSize={12}
                    padding={{ left: 10, right: 10 }}
                />
                <YAxis axisLine={false} tick={false} width={25} />
                <CartesianGrid vertical={false} height={0.5} strokeWidth={0.3} />
                {/* <Tooltip /> */}
                <Area type="monotone" dataKey="value" stroke="#f59e0b55" fillOpacity={1} fill="url(#colorUv)" />
                <Area type="monotone" dataKey="value2" stroke="#1f293355" fillOpacity={1} fill="url(#colorPv)" />
            </AreaChart>
        </div>
    )
}