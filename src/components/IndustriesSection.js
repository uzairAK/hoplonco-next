"use client";
import Image from "next/image";
import Link from "next/link";
import InfoCard from "./InfoCard";
import { Smile } from "lucide-react";
import EclipseSection from "./EclipseSection";
import Column from "./Column";
import { useContactModal } from "@/app/providers/ContactModalProvider";

// const col1 = [
//   { label: "Accounting & Auditing", icon: "🧾" },
//   { label: "Event Marketing", icon: "📣" },
//   { label: "Travel & Tourism", icon: "🧳" },
//   { label: "Wholesale / Retail", icon: "🏬" },
//   { label: "Consumer Products & Brands", icon: "📦" },
//   { label: "Restaurants & Hotels", icon: "🍽️" },
// ];

// const col2 = [
//   { label: "Security & Manpower", icon: "🛡️" },
//   { label: "Online E-Commerce Platforms", icon: "🛒" },
//   { label: "Automotive / Car Detailers", icon: "🚗" },
//   { label: "Government Sectors", icon: "🏛️" },
//   { label: "Health Care", icon: "🏥" },
//   { label: "Food & Beverage", icon: "🥤" },
//   { label: "Hospitality", icon: "🛎️" },
// ];

// const col3 = [
//   { label: "Telecommunications", icon: "📡" },
//   { label: "Legal & Lawyers", icon: "⚖️" },
//   { label: "Real Estate / Construction", icon: "🏗️" },
//   { label: "Auto Spare Parts", icon: "🔧" },
//   { label: "Accounting Service", icon: "📊" },
//   { label: "Interior Design", icon: "🛋️" },
//   { label: "Information Technology", icon: "💻" },
// ];

// const col4 = [
//   { label: "Homecare Services", icon: "🧹" },
//   { label: "Medical & Clinics", icon: "🩺" },
//   { label: "Oil & Gas Companies", icon: "🛢️" },
//   { label: "Public Affairs", icon: "🗳️" },
//   { label: "Education / Schools / Universities", icon: "🎓" },
//   { label: "Lifestyle Apparel", icon: "👕" },
//   { label: "Insurance", icon: "🧾" },
// ];

const col1 = [
  { label: "Telecommunications", icon: "4" },
  { label: "Legal & Lawyers", icon: "10" },
  { label: "Real Estate / Construction", icon: "17" },
  { label: "Auto Spare Parts", icon: "5" },
  { label: "Accounting Service", icon: "11" },
  { label: "Interior Design", icon: "18" },
  { label: "Information Technology", icon: "25" },
  { label: "Homecare Services", icon: "13" },
  { label: "Medical & Clinics", icon: "6" },
  { label: "Oil & Gas Companies", icon: "12" },
  { label: "Public Affairs", icon: "20" },
  { label: "Education / Schools / Universities", icon: "19" },
  { label: "Lifestyle Apparel", icon: "27" },
  { label: "Insurance", icon: "26" },
];

const col2= [
      { label: "Homecare Services", icon: "13" },
  { label: "Medical & Clinics", icon: "6" },
  { label: "Oil & Gas Companies", icon: "12" },
  { label: "Public Affairs", icon: "20" },
  { label: "Education / Schools / Universities", icon: "19" },
  { label: "Lifestyle Apparel", icon: "27" },
  { label: "Insurance", icon: "26" },
  { label: "Telecommunications", icon: "4" },
  { label: "Legal & Lawyers", icon: "10" },
  { label: "Real Estate / Construction", icon: "17" },
  { label: "Auto Spare Parts", icon: "5" },
  { label: "Accounting Service", icon: "11" },
  { label: "Interior Design", icon: "18" },
  { label: "Information Technology", icon: "25" },
];

const col3 = [
  { label: "Accounting & Auditing", icon: "1" },
    { label: "Event Marketing", icon: "30" },
  { label: "Accounting & Auditing", icon: "7" },
  { label: "Travel & Tourism", icon: "14" },
  { label: "Wholesale / Retail", icon: "21" },
  { label: "Consumer Products & Brands", icon: "28" },
  { label: "Restaurants & Hotels", icon: "2" },
  { label: "Security & Manpower", icon: "3" },
  { label: "Online E-Commerce Platforms", icon: "9" },
  { label: "Automotive / Car Detailers", icon: "16" },
  { label: "Government Sectors", icon: "8" },
  { label: "Health Care", icon: "15" },
  { label: "Food & Beverage", icon: "29" },
  { label: "Hospitality", icon: "24" },

];

const col4 = [
      { label: "Security & Manpower", icon: "3" },
  { label: "Online E-Commerce Platforms", icon: "9" },
  { label: "Automotive / Car Detailers", icon: "16" },
  { label: "Government Sectors", icon: "8" },
  { label: "Health Care", icon: "15" },
  { label: "Food & Beverage", icon: "29" },
  { label: "Hospitality", icon: "24" },
  { label: "Accounting & Auditing", icon: "1" },
    { label: "Event Marketing", icon: "30" },
  { label: "Accounting & Auditing", icon: "7" },
  { label: "Travel & Tourism", icon: "14" },
  { label: "Wholesale / Retail", icon: "21" },
  { label: "Consumer Products & Brands", icon: "28" },
  { label: "Restaurants & Hotels", icon: "2" },
];


export default function IndustriesSection() {
      const { open } = useContactModal();
    
    return (
            <section className="bg-transparent flex flex-col justify-center px-6 mt-24 max-w-7xl mx-auto">
                <div className="my-5 flex flex-col md:flex-row max-w-[1400px]">
                <div>
                    <div className="my-4">
                        <span className="bg-primary text-black text-[14px] border-1 p-3 px-8 border-dashed rounded-full border-primary">Industries We Serve</span>

                    </div>
                    <h1 className="text-black font-[700] text-4xl md:text-7xl max-w-[800px] leading-tight my-6">We Designed & Developed <br/> Websites For</h1>
                    <h2 className="text-[#888888] max-w-[800px] font-[300] text-[20px]">
                        Our specialized expert professionals to create, develop and design responsive websites which will be displayed on any device according to its screen size.
                    </h2>

                        <Image src={"/statue-2.png"} width={806} height={674} alt="statue" objectFit="contain" />
                </div>
                <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-2 md:gap-2 md:mt-50 overflow-hidden">
                    <Column items={col1} duration={30} />
                    <Column items={col2} reverse duration={34} />
                    <Column items={col3} duration={32} />
                    <Column items={col4} reverse duration={36} />
                </div>
                </div>
                <div className="hidden md:flex space-x-2 text-black font-medium my-10 mx-auto">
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
