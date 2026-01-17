import { useNavigate, useParams } from "react-router";
import BreadCrumbs from "../../../components/BreadCrumb";
import { CustomTable, CustomTableBody, CustomTableData, CustomTableHeaders, CustomTableRow } from "../../../components/table/custom-table";
import SelectInput from "../../../components/formInputs/SelectInput";
import TextInput from "../../../components/formInputs/TextInput";
import LabelValue from "../../../components/LabelValue";
import { useState } from "react";

export default function SupplierDetails() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [details, _] = useState<any>(null)
    console.log(id)

    return (
        <div className="w-full flex flex-col gap-5">
            <BreadCrumbs
                paths={[
                    {
                        title: "Suppliers",
                        route: "/suppliers-agents",
                        style: "text-secondary"
                    },
                    {
                        title: "BDR-COM-GAC-012",
                        route: "/suppliers-agents"
                    },
                    {
                        title: "Details",
                        route: "#"
                    }
                ]}
            />
            <div className="w-full bg-background p-5 rounded-xl flex flex-col gap-5">
                <p className="uppercase sora-medium text-base">Supplier Information</p>
                <div className="w-full grid grid-cols-3 gap-7">
                    <LabelValue
                        label="Company Registration Number"
                        value={details?.company_reg_no || "BDR-COM-GAC-012"}
                    />
                    <LabelValue
                        label="Company Name"
                        value={details?.name || "Golden Age Cooperation"}
                    />
                    <LabelValue
                        label="Company Phone"
                        value={details?.name || "020 843 2393"}
                    />
                    <LabelValue
                        label="Company Email"
                        value={details?.name || "reubennkans@gmail.com"}
                    />
                    <LabelValue
                        label="Company Address"
                        value={details?.name || "Castle Road, Kwame Nkrumah Ave"}
                    />
                    <LabelValue
                        label="Active Status"
                        value={details?.is_active === true ? "Active" : "Inactive"}
                    />
                </div>
            </div>
            <p className="uppercase sora-semiBold text-base mt-5">Agents</p>
            <div className="w-full bg-background p-5 flex rounded-xl gap-5">
                <TextInput
                    label="Search"
                />
                <div className="w-fit flex items-center gap-5">
                    <SelectInput
                        label="ID type"
                        className="w-fit!"
                    />
                    <SelectInput
                        label="Role"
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
                                    onClick={() => navigate(`./suppliers/${index}`)}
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
                                        <div className={`inline-block w-fit text-[10px] px-2 py-1 rounded-full ${item?.is_active === true ? "bg-success!" : "bg-primary!"}`}>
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