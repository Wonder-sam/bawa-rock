import { useEffect, useRef, useState } from "react";
import { Bar, BarChart, CartesianGrid, Rectangle, XAxis, YAxis } from "recharts";
import SelectInput from "../../../../components/formInputs/SelectInput";

export default function CustomBarChart({ data, title = "" }: { data: any, title?: string }) {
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
        <div ref={chartRef} className="w-full flex flex-col rounded-xl border border-border p-5 gap-y-8 bg-transparent">
            <div className="flex justify-between items-center">
                <p className="text-[#241B28] sora-medium text-lg">{title}</p>
                <div className="w-fit flex items-center gap-3">
                    <SelectInput
                        data={options}
                        wrapperClassName="text-xs w-fit!"
                        className="placeholder:text-xs! py-1 px-1 text-xs"
                    />
                    {/* <p className="text-[#902CC9] dm-sans-600 text-base">See all</p> */}
                </div>
            </div>
            <BarChart width={charWidth-45} height={200} data={data}
                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                    <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorPv" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#1f2933" stopOpacity={0.4} />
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
                <YAxis axisLine={false} fontSize={10.9} />
                <CartesianGrid vertical={false} height={0.5} strokeWidth={0.3} />
                {/* <Tooltip /> */}
                {/* <Area type="monotone" dataKey="uv" stroke="#7F56D9" fillOpacity={1} fill="url(#colorUv)" /> */}
                 <Bar type="monotone" dataKey="value" barSize={"5%"} stroke="none" fillOpacity={1} radius={[8, 8, 0, 0]} fill="url(#colorUv)" activeBar={<Rectangle radius={[8, 8, 0, 0]} fill="#f59e0b9d" stroke="#f59e0b9d" />} />
                <Bar type="monotone" dataKey="value2" barSize={"5%"} stroke="none" fillOpacity={1} radius={[8, 8, 0, 0]} fill="url(#colorPv)" activeBar={<Rectangle radius={[8, 8, 0, 0]} fill="#6E39CB9d" stroke="#6E39CB9d" />} />
            </BarChart>
        </div>
    )
}