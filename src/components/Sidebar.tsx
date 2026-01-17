import { NavLink } from "react-router"
import Image from "./Image";
import { HiChevronDown } from "react-icons/hi";
import { MdOutlineDashboard } from "react-icons/md";
import { useState } from "react";

export default function SideBar({ isVisible, setIsVisible }: { isVisible: boolean, setIsVisible: any }) {
    const activeClassName = "w-full flex items-center text-whiteText bg-primary px-3 py-2.5 sora-regular flex gap-x-3 rounded-lg"
    const inactiveClassName = "w-full flex items-center text-secondary px-3 py-2.5 sora-regular flex gap-x-3 bg-background rounded-lg"
    const [activeTab, setActiveTab] = useState("")


    return (
        <div className="w-full h-full flex flex-col items-center justify-start bg-transparent shadow-lg sticky top-0 z-30 gap-5">
            <div className="w-full flex gap-4 items-center py-2 border-b border-border px-7">
                <div className="h-10">
                    <Image
                        url="/logo.jpg"
                        className="h-full object-contain"
                    />
                </div>
                <div>
                    <p className="sora-medium text-lg text-primary">Bawa-Rock</p>
                </div>
            </div>
            <div className="w-full lg:flex flex-col items-center gap-5 text-xs hidden px-2">
                {
                    tabs.map((item, index) => (
                        item?.children ?
                            <div className={`w-full flex flex-col bg-background rounded-lg gap-2 ${ activeTab === item?.route?"pb-3":"pb-0"}`}>
                                <div
                                    key={index}
                                    className={inactiveClassName + " text-secondary bg-transparent! justify-between"}
                                    onClick={() => item?.route === activeTab ? setActiveTab("") : setActiveTab(item?.route)}
                                >
                                    {/* {item?.icon} */}
                                    <span className="line-clamp-1 text-secondary">{item.name}</span>
                                    {
                                        item?.children &&
                                        <HiChevronDown className={`text-xl text-secondary transition-all ${ activeTab === item?.route?"rotate-180":"rotate-0"}`} />
                                    }
                                </div>
                                {
                                    activeTab === item?.route &&
                                    <div className="flex flex-col gap-2 px-2">
                                        {
                                            item.children.map((subItem, subIndex) => (
                                                <NavLink
                                                    key={subIndex}
                                                    to={`${subItem.route}`}
                                                    className={({ isActive }) => isActive ? activeClassName : inactiveClassName}
                                                >
                                                    {subItem?.icon}
                                                    <span className="line-clamp-1">{subItem.name}</span>
                                                </NavLink>
                                            ))
                                        }
                                    </div>
                                }
                            </div>
                            :
                            <NavLink
                                key={index}
                                to={`${item.route}`}
                                className={({ isActive }) => isActive ? activeClassName : inactiveClassName}
                            >
                                {item?.icon}
                                <span className="line-clamp-1">{item.name}</span>
                            </NavLink>
                    ))
                }
                <div
                    className={inactiveClassName + " w-full relative justify-between hidden"}
                    onClick={(e) => {
                        e.stopPropagation();
                        setIsVisible(!isVisible)
                    }}
                >
                    <p>More</p>
                    <HiChevronDown />
                    {
                        isVisible &&
                        <div className="">
                            <NavLink
                                to={`approvals`}
                                className={({ isActive }) => isActive ? activeClassName : inactiveClassName + " hover:bg-primary/10"}
                            >
                                Approvals
                            </NavLink>
                            <NavLink
                                to={`referrals`}
                                className={({ isActive }) => isActive ? activeClassName : inactiveClassName + " hover:bg-primary/10"}
                            >
                                Referrals
                            </NavLink>
                            <NavLink
                                to={`app`}
                                className={({ isActive }) => isActive ? activeClassName : inactiveClassName + " hover:bg-primary/10"}
                            >
                                App
                            </NavLink>
                        </div>
                    }
                </div>
            </div>
        </div>
    )
}

const tabs = [
    {
        name: "Dashboard",
        route: "dashboard",
        icon: <MdOutlineDashboard className="text-lg" />
    },
     {
        name: "Suppliers & Agents",
        route: "suppliers-agents",
        icon: <MdOutlineDashboard className="text-lg" />,
        children: [
            {
                name: "Suppliers",
                route: "suppliers-agents/suppliers",
                icon: <MdOutlineDashboard className="text-lg" />,
            },
            {
                name: "Agents",
                route: "suppliers-agents/agents",
                icon: <MdOutlineDashboard className="text-lg" />,
            },
        ]
    },
    {
        name: "Assets",
        route: "assets",
        icon: <MdOutlineDashboard className="text-lg" />
    },
    {
        name: "Purchases",
        route: "purchases",
        icon: <MdOutlineDashboard className="text-lg" />
    },
    {
        name: "Approval & Authorization Engine",
        route: "approval-authorization",
        icon: <MdOutlineDashboard className="text-lg" />,
        children: [
            {
                name: "Gold Purchase Approvals",
                route: "approval-authorization/gold-purchases",
                icon: <MdOutlineDashboard className="text-lg" />,
            },
            {
                name: "High Value Payment Approval",
                route: "approval-authorization/high-value-payments",
                icon: <MdOutlineDashboard className="text-lg" />,
            },
            {
                name: "Export Batch Authorization",
                route: "approval-authorization/export-batch",
                icon: <MdOutlineDashboard className="text-lg" />,
            }
        ]
    },
]