"use client";
import Image from "next/image";
import Link from "next/link";
import InfoCard from "./InfoCard";
import { Smile } from "lucide-react";
import CustomShapeCard from "./CustomShapeCard";
import MonoIcon from "./MonoIcon";
import { useContactModal } from "@/app/providers/ContactModalProvider";
import CtnButtons from "./CtnButtons";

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
    title: <>WordPress <br />Development</>,
    iconSrc: "/services/4.png",
  },
  {
    title: <>CMS <br />Development</>,
    iconSrc: "/services/5.png",
  },
  {
    title: <>UX/UI <br /> Design</>,
    iconSrc: "/services/6.png",
  },
  {
    title: <>Landing Page <br /> Design</>,
    iconSrc: "/services/2.png",
  },
  {
    title: <>MarketPlace <br />Website Development</>,
    iconSrc: "/services/7.png",
  },
  {
    title: "Web Maintenance & Support",
    iconSrc: "/services/8.png",
  },
  {
    title: <>Website <br />Security</>,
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
      <div className="my-5 w-full overflow-auto [-ms-overflow-style:none] [scrollbar-width:none]">
        <div className="hidden md:flex gap-2 flex-wrap justify-center">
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
        <div className="inline-flex md:hidden gap-2 flex-wrap justify-center h-144 flex-col animate-marquee">
          {deliverables.map((item, i) => (
            <CustomShapeCard key={item.title + "sm" + i} icon={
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
        <div className="my-4 text-center block md:hidden">
          <div className="relative inline-block">
            <span className="relative z-10 px-16 py-3 text-white">Drag</span>
            <svg className="absolute top-0 left-0 w-full h-full pointer-events-none ">
              <rect width="100%" height="100%"
                rx="20" ry="20"
                fill="none" stroke="#fff"
                strokeWidth="1"
                strokeDasharray="8 4"
                strokeDashoffset="1">
                <animate attributeName="stroke-dashoffset" from="0" to="100" dur="2s" repeatCount="indefinite" />
              </rect>
            </svg>
          </div>


        </div>
      <CtnButtons />
      {/* <div className="flex space-x-2 text-black font-medium my-10">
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

      </div> */}

    </section>
  );
}
