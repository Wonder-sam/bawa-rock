import { Cell, Legend, Pie, PieChart } from "recharts";
import { useEffect, useRef, useState } from "react";
import { BiDotsVertical } from "react-icons/bi";

export default function CustomPieChart({ data, title="" }: { data: any; title:any }) {
    const chartRef = useRef<HTMLDivElement>(null)
    const [charWidth, setChartWidth] = useState(0)

    // const renderCustomAxisTick = ({ x, y, payload }: any) => (
    //     <text x={x} y={y + 20} fill="#475467" textAnchor="middle" dy={-6} className="text-xs">{payload.value}</text>
    // )

    const renderColorfulLegendText = (value: string, entry: any) => {
        const { color } = entry;

        return <span className="text-sm" style={{ color }}>{value}</span>;
    };

    // const COLORS = ['#f59e0b9d', '#1f29339d', '#C50000', '#344054'];
    const onPieEnter = () => {

    }

    useEffect(() => {
        setChartWidth(chartRef?.current?.offsetWidth || 0)
    }, [chartRef?.current?.clientWidth])

    return (
        <div ref={chartRef} className="w-full pt-6 pb-5 flex flex-col gap-y-5">
            <div className="px-6 w-full flex justify-between items-center">
                <p className="sora-medium text-lg">{title}</p>
                <div className="w-fit hidden">
                    <div className="w-fit flex items-center gap-x-2">
                        <button className="bg-white rounded-lg border border-[#D0D5DD] py-2.5 px-3.5 shadow-xs">
                            <p className="text-xs sora-medium text-[#344054]">View full report</p>
                        </button>
                        <BiDotsVertical
                            className="hover:cursor-pointer"
                            stroke="#98A2B3"
                        />
                    </div>

                </div>
            </div>
            <PieChart width={charWidth} height={200} onMouseEnter={onPieEnter}>
                <Legend verticalAlign="middle" align="right" layout="vertical" iconSize={8} formatter={renderColorfulLegendText} />
                <Pie
                    data={data}
                    cx={120}
                    cy={95}
                    innerRadius={50}
                    outerRadius={100}
                    fill="#8884d8"
                    paddingAngle={0}
                    dataKey="value"
                >
                    <defs>
                        <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.5} />
                            <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="colorPv" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#1f2933" stopOpacity={0.5} />
                            <stop offset="95%" stopColor="#1f2933" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    {data.map((_: any, index: number) => (
                        <Cell key={`cell-${index}`} stroke={index % 2 === 0 ? "#f59e0b55" : "#1f293355"} fill={index % 2 === 0 ? "url(#colorUv)" : "url(#colorPv)"} />
                    ))}
                </Pie>
            </PieChart>
        </div>
    )
}