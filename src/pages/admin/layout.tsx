import { Outlet } from "react-router";
import SideBar from "../../components/Sidebar";
import { useState } from "react";
import Header from "../../components/Header";

export default function Layout() {
    const [isVisible, setIsVisible] = useState(false);

    return (
        <div className="w-full h-screen bg-[url('/miner.jpg')]" onClick={() => setIsVisible(false)}>
            <div className="w-full h-full flex bg-background backdrop-blur-md">
                <div className="w-[15%] h-full border-r border-border">
                    <SideBar
                        isVisible={isVisible}
                        setIsVisible={setIsVisible}
                    />
                </div>
                <div className="w-[85%] flex flex-col h-full bg-transparent overflow-y-scroll">
                    <Header />
                    <div className="w-full px-7 py-4">
                        <Outlet />
                    </div>
                </div>
            </div>
        </div>
    )
}