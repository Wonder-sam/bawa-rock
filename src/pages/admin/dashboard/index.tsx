import { FiFilter } from "react-icons/fi"
import SelectInput from "../../../components/formInputs/SelectInput"
import PageHeader from "../../../components/PageHeader"
import CustomButton from "../../../components/formInputs/CustomButton"
import { BiCalendar, BiCheck, BiChevronDown } from "react-icons/bi"
import { AiFillGold } from "react-icons/ai"
import { FaClockRotateLeft } from "react-icons/fa6"
import { TbFlag3 } from "react-icons/tb"
import { CustomTable, CustomTableBody, CustomTableData, CustomTableHeaders, CustomTableRow } from "../../../components/table/custom-table"
import dayjs from "dayjs"
import CustomAreaChart from "./components/CustomAreaChart"
import CustomPieChart from "./components/CustomPieChart"
import CustomBarChart from "./components/CustomBarChart"

export default function Dashboard() {
    return (
        <div className="w-full flex flex-col gap-5">
            <PageHeader
                title="Dashboard"
                subTitle="Overview of aggregrated gold, stocks and finances"
            />
            <div className="w-full flex gap-5">
                <div className="w-[40%] flex flex-col gap-5 bg-foreground p-4 rounded-lg border border-transparent">
                    <div className="w-fit flex gap-3">
                        <div className="flex gap-2 items-center text-text">
                            <FiFilter className="text-lg" />
                            <p className="sora-regular text-sm">Filter</p>
                        </div>
                        <SelectInput
                            className="w-fit! py-1! appearance-none"
                            leftIcon={<BiCalendar className="text-secondary sora-medium text-sm" />}
                            rightIcon={<BiChevronDown className="text-secondary sora-medium text-sm" />}
                        />
                        <CustomButton
                            title="Apply"
                            leftIcon={<BiCheck />}
                            className="w-fit! py-1!"
                        />
                    </div>
                    <div className="w-full grid grid-cols-2 gap-5">
                        {
                            stats.map((item, index) => (
                                <div
                                    key={index}
                                    className="w-full flex flex-col bg-card p-3 rounded-lg border border-border"
                                >
                                    <div className="flex flex-row items-center gap-x-2">
                                        <p>{item?.icon}</p>
                                        <p className="text-text sora-medium text-sm">{item?.name}</p>
                                    </div>
                                    <p className="text-primary text-3xl self-end sora-medium">{item?.value}</p>

                                </div>
                            ))
                        }
                    </div>
                    <div className="w-full">
                        <CustomPieChart
                            title="Stock vs Aggregation"
                            data={stats}
                        />
                    </div>
                </div>
                <div className="w-[60%] flex flex-col gap-5 bg-foreground p-3 rounded-lg border border-transparent">
                    <div className="w-full flex justify-between items-center">
                        <p className="text-text sora-medium text-sm">Risk Alerts</p>
                        <div className="w-fit flex gap-3">
                            <div className="flex gap-2 items-center text-text">
                                <FiFilter className="text-lg" />
                                <p className="sora-regular text-sm">Filter</p>
                            </div>
                            <SelectInput
                                className="w-fit! py-1! appearance-none"
                                leftIcon={<BiCalendar className="text-secondary sora-medium text-sm" />}
                                rightIcon={<BiChevronDown className="text-secondary sora-medium text-sm" />}
                            />
                            <CustomButton
                                title="Apply"
                                leftIcon={<BiCheck />}
                                className="w-fit! py-1!"
                            />
                        </div>
                    </div>
                    <div className="w-full grid grid-cols-3 gap-5">
                        {
                            stats2.map((item, index) => (
                                <div
                                    key={index}
                                    className="w-full flex flex-col bg-card p-3 rounded-lg border border-border"
                                >
                                    <div className="flex flex-row items-center gap-x-2">
                                        <p>{item?.icon}</p>
                                        <p className="text-secondary sora-medium text-sm">{item?.name}</p>
                                    </div>
                                    <p className="text-primary text-3xl self-end sora-medium">{item?.value}</p>

                                </div>
                            ))
                        }
                    </div>
                    <div className="w-full">
                        <CustomBarChart
                            title="Cash Paid vs Gold Held"
                            data={stats3}
                        />
                    </div>
                </div>
            </div>
            <div className="w-full flex">
                <CustomAreaChart
                    title="Assayed vs Purchased Discrepancies"
                    data={stats3}
                />
            </div>
            <div className="w-full flex flex-col gap-5 bg-background rounded-xl p-5">
                <p className="text-lg sora-medium">Recent Transactions</p>
                <CustomTable
                    data={Array.from({ length: 10 })}
                >
                    <CustomTableHeaders
                        headers={headers}
                    />
                    <CustomTableBody>
                        {
                            Array.from({ length: 10 }).map((_, index) => (
                                <CustomTableRow
                                    key={index}
                                >
                                    <CustomTableData
                                        data={"BWR-AAAAAA-00"}
                                    />
                                    <CustomTableData
                                        data={"GHC 210.00"}
                                    />
                                    <CustomTableData
                                        data={index % 2 === 0 ? "Successful" : "Failed"}
                                        textClassName={`${index % 2 === 0 ? "text-success!" : "text-failure!"}`}
                                    />
                                    <CustomTableData
                                        data={dayjs().format("DD MMM YYYY")}
                                    />
                                    <CustomTableData
                                        data={dayjs().format("DD MMM YYYY")}
                                    />
                                </CustomTableRow>
                            ))
                        }
                    </CustomTableBody>
                </CustomTable>
            </div>

        </div>
    )
}

const stats = [
    {
        name: "Total Gold Aggregated",
        icon: <AiFillGold className="text-primary text-3xl" />,
        value: 3
    },
    {
        name: "Stocks",
        icon: <AiFillGold className="text-primary text-3xl" />,
        value: 3
    }
]

const stats2 = [
    {
        name: "Variance",
        icon: <AiFillGold className="text-primary text-3xl" />,
        value: 3
    },
    {
        name: "Delay",
        icon: <FaClockRotateLeft className="text-primary text-xl" />,
        value: 12
    },
    {
        name: "Compliance Flags",
        icon: <TbFlag3 className="text-primary text-2xl" />,
        value: 34
    }
]

const stats3 = [
    {
        name: 'Jan',
        value: 4000,
        value2: 2400,
        amt: 2400,
    },
    {
        name: 'Feb',
        value: 3000,
        value2: 1398,
    },
    {
        name: 'Mar',
        value: 2000,
        value2: 9800,
    },
    {
        name: 'Apr',
        value: 2780,
        value2: 3908,
    },
    {
        name: 'May',
        value: 1890,
        value2: 4800,
    },
    {
        name: 'Jun',
        value: 2390,
        value2: 3800,
    },
    {
        name: 'Jul',
        value: 3490,
        value2: 4300,
    },
    {
        name: 'Aug',
        value: 4000,
        value2: 2400,
    },
    {
        name: 'Sep',
        value: 3000,
        value2: 1398,
    },
    {
        name: 'Oct',
        value: 2000,
        value2: 9800,
    },
    {
        name: 'Nov',
        value: 2780,
        value2: 3908,
    },
    {
        name: 'Dec',
        value: 1890,
        value2: 4800,
    }
]

const headers = [
    {
        id: "0",
        isSortable: false,
        title: "Transaction ID",
        style: ""
    },
    {
        id: "1",
        isSortable: false,
        title: "Amount",
        style: ""
    },
    {
        id: "2",
        isSortable: false,
        title: "Status",
        style: ""
    },
    {
        id: "3",
        isSortable: false,
        title: "Date Created",
        style: ""
    },
    {
        id: "4",
        isSortable: false,
        title: "last Updated",
        style: ""
    },
]