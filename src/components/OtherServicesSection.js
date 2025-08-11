"use client";
import Image from "next/image";
import Link from "next/link";
import InfoCard from "./InfoCard";
import { Smile } from "lucide-react";
import CustomShapeCard from "./CustomShapeCard";
import EclipseSection from "./EclipseSection";
import CodingIcon from '../../public/coding.svg';
import { useContactModal } from "@/app/providers/ContactModalProvider";

export default function OtherServicesSection() {
      const { open } = useContactModal();
    
    return (
        <EclipseSection
            height={120}
            gradientStart="#000"
            gradientEnd="#666"
            includeFooter={false}
            style={{ background: `#D8FF36` }}
        >
            <section className="bg-transparent flex flex-col items-center items-center justify-center px-6" style={{ background: `linear-gradient(180deg, #333, #fff)` }}>
                <div className="my-4">
                    <span className="text-primary text-[14px] border-1 p-3 m-4 px-8 border-dashed rounded-full border-primary">Other Services</span>

                </div>
                <h1 className="text-white font-[700] text-4xl md:text-7xl max-w-[800px] text-center leading-tight my-6">Your Dream Website, <br/>Made Reality</h1>
                <h2 className="text-white text-center max-w-[800px] font-[300] text-[20px]">
                    We provide bespoke solutions that bridge the gap between commercial possibilities and creative resolution, while delivering effectiveness for our clients.
                </h2>
                <div className="my-5">
                    <div className="flex gap-2 flex-wrap">
                        <CustomShapeCard icon={CodingIcon.src}
                        title={<>Social Media <br/>Marketing</>} />
                        <CustomShapeCard icon={CodingIcon.src} title={<>UX/UI <br/> Design</>} />
                        <CustomShapeCard icon={CodingIcon.src} title={<>Mobile App <br/>Development</>} />
                        <CustomShapeCard icon={CodingIcon.src} title={<>Digital Marketing <br/>Strategy</>} />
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
                <div className="my-10"></div>

            </section>
        </EclipseSection>
    );
}
