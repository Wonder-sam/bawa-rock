import { CgChevronRight } from "react-icons/cg";
import { Link } from "react-router";

export default function BreadCrumbs({ paths }: { paths: any[] }) {
    return (
        <div className="flex items-center gap-x-1.5">
            {
                paths.map((item, index) => (
                    <div className="flex items-center gap-x-1.5" key={index}>
                        <Link to={item?.route} replace={true}>
                            <p key={index} className={`capitalize ${item.style}`}>{item?.title}</p>
                        </Link>
                        {
                            index !== paths?.length - 1 &&
                            <CgChevronRight className="text-xl text-secText" />
                        }
                    </div>
                ))
            }

        </div>
    )

}