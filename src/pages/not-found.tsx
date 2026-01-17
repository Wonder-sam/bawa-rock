import { useNavigate } from "react-router"

export default function NotFound() {
    const navigate = useNavigate();

    return (
        <div className="w-full h-full justify-center items-center grainy-bg bg-transparent py-16 px-10 md:px-12 lg:px-16 xl:px-32 flex flex-col gap-y-16">
            <div className="flex flex-col items-center z-20 gap-3 mb-10">
                <div className="w-[40%] md:w-[30%] lg:w-[20%]">
                    <img
                        src="/empty.png"
                        className="aspect-square w-full object-cover"
                    />
                </div>
                <p className="text-xl lg:text-3xl text-secondary text-center sora-regular">Under Development</p>
                <button
                    className="bg-secondary text-whiteText py-2 px-10 rounded-xl text-xs md:text-base mt-5"
                    onClick={() => navigate("./../")}
                >
                    Return to Homepage
                </button>
            </div>
        </div>
    )
}