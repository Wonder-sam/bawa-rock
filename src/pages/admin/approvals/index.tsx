import dayjs from "dayjs";
import SelectInput from "../../../components/formInputs/SelectInput";
import TextInput from "../../../components/formInputs/TextInput";
import PageHeader from "../../../components/PageHeader";
import { CustomTable, CustomTableBody, CustomTableData, CustomTableHeaders, CustomTableRow } from "../../../components/table/custom-table";

export default function Approvals() {
    return (
        <div className="w-full bg-transparent flex flex-col gap-y-5">
            <PageHeader
                title="Approvals"
                subTitle="Manage requests"
            />
            <div className="w-full bg-background p-5 flex rounded-xl gap-5">
                <TextInput
                    label="Search"
                />
                <div className="w-fit flex items-center gap-5">
                    <SelectInput
                        label="Request type"
                        className="w-fit!"
                    />
                    <SelectInput
                        label="Status"
                        className="w-fit!"
                    />
                </div>
            </div>
            <CustomTable
                data={Array.from({ length: 15 })}
            >
                <CustomTableHeaders
                    headers={headers}
                />
                <CustomTableBody>
                    {
                        Array.from({ length: 15 }).map((_, index) => (
                            <CustomTableRow
                                key={index}
                            >
                                <CustomTableData
                                    data={"GOLD-001"}
                                />
                                <CustomTableData
                                    data={"BWR-AAAAAA-00"}
                                />
                                <CustomTableData
                                    data={"GHC 210.00"}
                                />
                                <CustomTableData
                                    data={"GHC 210.00"}
                                />
                                <CustomTableData
                                    data={index % 2 === 0 ? "Mobile Money" : "Bank"}
                                />
                                <CustomTableData
                                    data={
                                        <div className={`inline-block w-fit text-xs px-2 py-0.5 rounded-full ${index % 2 === 0 ? "bg-success!" : "bg-failure!"}`}>
                                            <p>{index % 2 === 0 ? "approved" : "unapproved"}</p>
                                        </div>
                                    }
                                    className="text-center"
                                    textClassName={`${index % 2 === 0 ? "text-whiteText!" : "text-whiteText!"}`}
                                />
                                <CustomTableData
                                    data={dayjs().format("DD MMM YYYY hh:mm:ss a")}
                                />
                                {/* <CustomTableData
                                    data={dayjs().format("DD MMM YYYY")}
                                /> */}
                            </CustomTableRow>
                        ))
                    }
                </CustomTableBody>
            </CustomTable>
        </div>
    )
}



const headers = [
    {
        id: "0",
        isSortable: false,
        title: "Item ID",
        style: "w-[20%] rounded-tl-2xl!"
    },
    {
        id: "1",
        isSortable: false,
        title: "Payment Reference",
        style: ""
    },
    {
        id: "1",
        isSortable: false,
        title: "Amount",
        style: ""
    },
    {
        id: "1",
        isSortable: false,
        title: "Amount Received",
        style: ""
    },
    {
        id: "1",
        isSortable: false,
        title: "Payment Channel",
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
        title: "Date Purchased",
        style: ""
    },
    // {
    //     id: "4",
    //     isSortable: false,
    //     title: "last Updated",
    //     style: "rounded-tr-2xl!"
    // },
]