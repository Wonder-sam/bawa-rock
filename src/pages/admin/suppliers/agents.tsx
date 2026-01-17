import { IoAdd } from "react-icons/io5";
import CustomButton from "../../../components/formInputs/CustomButton";
import SelectInput from "../../../components/formInputs/SelectInput";
import TextInput from "../../../components/formInputs/TextInput";
import PageHeader from "../../../components/PageHeader";
import { CustomTable, CustomTableBody, CustomTableData, CustomTableHeaders, CustomTableRow } from "../../../components/table/custom-table";
import { useNavigate } from "react-router";

export default function Agents() {
    const navigate = useNavigate();

    return (
        <div className="w-full bg-transparent flex flex-col gap-y-5">
            <PageHeader
                title="Agents"
                subTitle="Manage agents"
                actions={
                    <div>
                        <CustomButton
                            title="New Agent"
                            leftIcon={<IoAdd />}
                            onClick={() => navigate("new")}
                        />
                    </div>
                }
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
                        Array.from({ length: 15 }).map((item: any, index) => (
                            <CustomTableRow
                                key={index}
                            >
                                <CustomTableData
                                    // onClick={() => navigate(`./suppliers/${index}`)}
                                    data={item?.company_reg_no || "BDR-COM-GAC-012"}
                                />
                                <CustomTableData
                                    data={item?.name || "Benjamin Gordon"}
                                />
                                <CustomTableData
                                    data={item?.email || "reubennkans@gmail.com"}
                                />
                                <CustomTableData
                                    data={item?.id_type || "Ghana Card"}
                                />
                                <CustomTableData
                                    data={item?.id_no || "GHA-000000000-1"}
                                />
                                <CustomTableData
                                    data={
                                        <div className={`inline-block w-fit text-xs px-2 py-0.5 rounded-full ${item?.is_active === true ? "bg-success!" : "bg-failure!"}`}>
                                            <p>{"Agent"}</p>
                                        </div>
                                    }
                                    className="text-center"
                                    textClassName={`${item?.is_active === true ? "text-whiteText!" : "text-whiteText!"}`}
                                />
                                <CustomTableData
                                    data={"Ben Garzi"}
                                    textClassName="underline underline-offset-3 text-primary!"
                                />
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
        title: "License ID",
        style: "rounded-tl-2xl!"
    },
    {
        id: "1",
        isSortable: false,
        title: "Name",
        style: "w-[20%]"
    },
    {
        id: "1",
        isSortable: false,
        title: "Email",
        style: ""
    },
    {
        id: "1",
        isSortable: false,
        title: "ID Type",
        style: ""
    },
    {
        id: "1",
        isSortable: false,
        title: "ID No",
        style: ""
    },
    {
        id: "2",
        isSortable: false,
        title: "Role",
        style: ""
    },
    {
        id: "3",
        isSortable: false,
        title: "Created By",
        style: ""
    },
    // {
    //     id: "4",
    //     isSortable: false,
    //     title: "last Updated",
    //     style: "rounded-tr-2xl!"
    // },
]