"use client";

import Image from "next/image";
import Link from "next/link";
import InfoCard from "./InfoCard";
import { Smile } from "lucide-react";
import CustomShapeCard from "./CustomShapeCard";
import EclipseSection from "./EclipseSection";
import TabsNav from "./TabsNav";
import Technologies from "./Technologies";
import TechnologiesGrid from "./TechnologiesGrid";
import { useState } from "react";
import { useContactModal } from "@/app/providers/ContactModalProvider";

export default function TechnologiesSection() {
      const { open } = useContactModal();
    
    const categories = ["Mobile", "Front End", "Database", "Backend", "CMS", "Infra & DevOps"];
    const [activeTab, setActiveTab] = useState(0);

    return (
        <EclipseSection
            height={120}
            gradientStart="#F6FFD2"
            gradientEnd="#F6FFD2"
            includeFooter={false}
            style={{ background: `#000` }}
        >
            <section className="bg-transparent flex flex-col items-center items-center justify-center px-6" style={{ background: `linear-gradient(180deg, #F6FFD2, #fff)` }}>
                <div className="my-4">
                    <span className="bg-white text-black text-[14px] border-1 p-3 m-4 px-8 border-dashed rounded-full border-[#D9D9D9]">Technologies we work with</span>

                </div>
                <h1 className="text-black font-[700] text-4xl md:text-7xl max-w-[800px] text-center leading-tight my-6">Trusted by Industry & Leaders Worldwide</h1>
                <h2 className="text-white text-center w-[800px] font-[300] text-[20px]">
                    We provide bespoke solutions that bridge the gap between commercial possibilities and creative resolution, while delivering effectiveness for our clients.
                </h2>
                <div className="my-5">
                    <TabsNav active={activeTab} onChange={setActiveTab} />
                </div>
                <TechnologiesGrid category={categories[activeTab]} />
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
        </EclipseSection>
    );
}
