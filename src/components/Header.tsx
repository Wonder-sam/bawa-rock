import { useContext } from "react"
import { useNavigate } from "react-router"
import { AuthContext } from "../contexts/AuthContext"
import Image from "./Image";
import { BiChevronDown } from "react-icons/bi";

export default function Header() {
    const { userData, signOut } = useContext(AuthContext);
    const navigate = useNavigate();


    return (
        <div className="w-full flex items-center justify-end bg-background border-b border-border px-7 py-1.5 sticky top-0 z-30">

            <div className="flex gap-x-2 items-center">
                <div className="w-10 aspect-square bg-transparent rounded-full border border-primary/70 p-0.5">
                    <div className="p-0.5 border border-primary/70 rounded-full overflow-hidden">
                        <Image
                            url={userData?.image}
                            placeholder="/logo.jpg"
                            className="w-full object-cover"
                        />
                    </div>
                </div>
                <div className="flex flex-col text-secondary text-[10px] sora-regular">
                    <p>{userData?.first_name || "Danny"} {userData?.last_name || "Keys"}</p>
                    <p
                        className="hover:cursor-pointer hover:text-red-500 underline underline-offset-2"
                        onClick={() => {
                            signOut().then(() => {
                                navigate("/")
                            })
                        }}
                    >Logout</p>
                </div>
                <BiChevronDown className="text-text ml-5 text-lg" />
            </div>
        </div>
    )
}