"use client";
import Image from "next/image";
import Link from "next/link";
import InfoCard from "./InfoCard";
import { Smile } from "lucide-react";
import CustomShapeCard from "./CustomShapeCard";
import MonoIcon from "./MonoIcon";
import { useContactModal } from "@/app/providers/ContactModalProvider";

const deliverables = [
  {
    title: <>Website Design & Development</>,
    iconSrc: "/services/1.svg",
  },
  {
    title: "E-Commerce Website Design & Development",
    iconSrc: "/services/5.png",
  },
  {
    title: "Web Portals and Custom Web Development",
    iconSrc: "/services/3.png",
  },
  {
    title: <>WordPress <br/>Development</>,
    iconSrc: "/services/4.png",
  },
  {
    title: <>CMS <br/>Development</>,
    iconSrc: "/services/5.png",
  },
  {
    title: <>UX/UI <br /> Design</>,
    iconSrc: "/services/6.png",
  },
  {
    title: <>Landing Page <br/> Design</>,
    iconSrc: "/services/2.png",
  },
  {
    title: <>MarketPlace <br/>Website Development</>,
    iconSrc: "/services/7.png",
  },
  {
    title: "Web Maintenance & Support",
    iconSrc: "/services/8.png",
  },
  {
    title: <>Website <br/>Security</>,
    iconSrc: "/services/9.png",
  },
  {
    title: "Mobile App Design & Development",
    iconSrc: "/services/10.png",
  },
  {
    title: "Mobile App Design & Development",
    iconSrc: "/services/11.svg",
  },
  // ...add as many as you like
];

export default function WebsiteDevelopmentSection() {
    const { open } = useContactModal();
  
    return (
        <section className="bg-black flex flex-col items-center items-center justify-center px-6 ">
            <div className="my-4">
                <span className="text-[#989898] text-[14px] border-1 p-3 m-4 px-8 border-dashed rounded-full border-primary">We provide quality services</span>

            </div>
            <h1 className="text-white font-[700] text-4xl md:text-7xl max-w-[1100px] text-center leading-tight my-6">Our Website development Service Deliverables</h1>
            <h2 className="text-[#979595] text-center max-w-[800px] font-[300] text-[20px]">
                We deliver effective, efficient & innovative digital services.
            </h2>
            <div className="my-5">
                <div className="flex gap-2 flex-wrap">
                    {deliverables.map((item, i) => (
                        <CustomShapeCard key={item.title + i} icon={
                            item.iconSrc
                            // <Image
                            //     src={item.iconSrc}
                            //     alt={item.title}
                            //     width={48}
                            //     height={48}
                            //     className="filter invert"
                            // />
                        }
                        title={item.title}
                         />
                    ))}
                </div>
            </div>
            <div className="hidden md:flex space-x-2 text-black font-medium my-10">
                <Link
                    href="/contact"
                    className="text-white border border-primary bg-black px-4 py-2 rounded-full text-sm hover:bg-white hover:text-black transition"
                >
                    Talk To Our Expert
                </Link>
                <Link
                    href="#"
            onClick={open}
                    className="text-black border border-primary bg-white px-4 py-2 rounded-full text-sm hover:bg-white hover:text-black transition"
                >
                    Get a Quote
                </Link>

            </div>

        </section>
    );
}
