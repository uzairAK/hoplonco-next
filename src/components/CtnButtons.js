import { useContactModal } from "@/app/providers/ContactModalProvider";
import Link from "next/link";


const CtnButtons = () => {
    const { open } = useContactModal();
    return (
        <div className="flex space-x-2 text-black font-medium my-10 theme-btn">
            <Link
                data-text="Talk To Our Expert"
                href="https://api.whatsapp.com/send/?phone=%2B971505452643&text&type=phone_number&app_absent=0"
                className="text-white border border-primary bg-black px-4 py-2 rounded-full text-sm hover:bg-white hover:text-black transition"
            >
                <span>
                    Talk To Our Expert
                </span>
            </Link>
            <Link
                data-text="Get a Quote"
                href="#"
                onClick={open}
                className="text-black border border-primary bg-white px-4 py-2 rounded-full text-sm hover:bg-white hover:text-black transition"
            >
                <span>
                    Get a Quote
                </span>
            </Link>

        </div>
    )
}

export default CtnButtons