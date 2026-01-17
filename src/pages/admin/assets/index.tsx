import { IoAdd } from "react-icons/io5";
import CustomButton from "../../../components/formInputs/CustomButton";
import SelectInput from "../../../components/formInputs/SelectInput";
import TextInput from "../../../components/formInputs/TextInput";
import PageHeader from "../../../components/PageHeader";
import { CustomTable, CustomTableBody, CustomTableData, CustomTableHeaders, CustomTableRow } from "../../../components/table/custom-table";
import dayjs from "dayjs";
import { useNavigate } from "react-router";

export default function Assets() {
    const navigate = useNavigate();

    return (
        <div className="w-full bg-transparent flex flex-col gap-y-5">
            <PageHeader
                title="Assets"
                subTitle="Manage assets"
                actions={
                    <div>
                        <CustomButton
                            title="New Asset"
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
                                    data={item?.asset_tag || "BDR-AS-012"}
                                />
                                <CustomTableData
                                    data={item?.name || "Benjamin Gordon"}
                                />
                                <CustomTableData
                                    data={item?.category || "Category 1"}
                                />
                                <CustomTableData
                                    data={item?.location || "Accra"}
                                />
                                <CustomTableData
                                    data={item?.current_value || "GHC 200.00"}
                                />
                                <CustomTableData
                                    data={item?.id_no || "GHC 120.00"}
                                />
                                <CustomTableData
                                    data={dayjs().format("DD MMM YYYY")}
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
        title: "Asset Tag",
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
        title: "Category",
        style: ""
    },
    {
        id: "1",
        isSortable: false,
        title: "Location",
        style: ""
    },
    {
        id: "1",
        isSortable: false,
        title: "Current Value",
        style: ""
    },
    {
        id: "2",
        isSortable: false,
        title: "Purchase Cost",
        style: ""
    },
    {
        id: "4",
        isSortable: false,
        title: "Purchase Date",
        style: "rounded-tr-2xl!"
    },
    {
        id: "3",
        isSortable: false,
        title: "Created By",
        style: ""
    },
]