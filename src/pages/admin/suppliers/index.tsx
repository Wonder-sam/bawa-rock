import { IoAdd } from "react-icons/io5";
import CustomButton from "../../../components/formInputs/CustomButton";
import SelectInput from "../../../components/formInputs/SelectInput";
import TextInput from "../../../components/formInputs/TextInput";
import PageHeader from "../../../components/PageHeader";
import { CustomTable, CustomTableBody, CustomTableData, CustomTableHeaders, CustomTableRow } from "../../../components/table/custom-table";
import { useNavigate } from "react-router";

export default function Suppliers() {
    const navigate = useNavigate();

    return (
        <div className="w-full bg-transparent flex flex-col gap-y-5">
            <PageHeader
                title="Suppliers"
                subTitle="Manage suppliers"
                actions={
                    <div>
                        <CustomButton
                            title="New Supplier"
                            leftIcon={<IoAdd />}
                            onClick={() => navigate("new")}
                        // className="bg-secondary"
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
                                    onClick={() => navigate(`./${index}`)}
                                    data={item?.company_reg_no || "BDR-COM-GAC-012"}
                                />
                                <CustomTableData
                                    onClick={() => navigate(`./${index}`)}
                                    data={item?.name || "Golden Age Cooperation"}
                                />
                                <CustomTableData
                                    onClick={() => navigate(`./${index}`)}
                                    data={item?.phone_no || "020 843 2393"}
                                />
                                <CustomTableData
                                    onClick={() => navigate(`./${index}`)}
                                    data={item?.email || "reubennkans@gmail.com"}
                                />
                                <CustomTableData
                                    onClick={() => navigate(`./${index}`)}
                                    data={item?.address || "Castle Road, Kwame Nkrumah Ave"}
                                />
                                <CustomTableData
                                    onClick={() => navigate(`./${index}`)}
                                    data={
                                        <div className={`inline-block w-fit text-xs px-2 py-0.5 rounded-full ${item?.is_active === true ? "bg-success!" : "bg-failure!"}`}>
                                            <p>{item?.is_active === true ? "Active" : "Inactive"}</p>
                                        </div>
                                    }
                                    className="text-center"
                                    textClassName={`${item?.is_active === true ? "text-whiteText!" : "text-whiteText!"}`}
                                />
                                <CustomTableData
                                    data={"Ben Garzi"}
                                    textClassName="underline underline-offset-3 text-primary!"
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
        title: "Compnay Reg No",
        style: "w-[20%] rounded-tl-2xl!"
    },
    {
        id: "1",
        isSortable: false,
        title: "Name",
        style: ""
    },
    {
        id: "1",
        isSortable: false,
        title: "Phone",
        style: ""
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
        title: "Address",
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