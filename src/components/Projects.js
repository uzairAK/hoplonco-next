"use client";
// Projects.js
import Image from "next/image";
import Link from "next/link";
import InfoCard from "./InfoCard";
import { Smile } from "lucide-react";
import CustomShapeCard from "./CustomShapeCard";
import EclipseSection from "./EclipseSection";
import ProjectsProgressBanner from "./ProjectsProgressBanner";
import ProjectsCarousel1 from "./ProjectsCarousel1";
import { useContactModal } from "@/app/providers/ContactModalProvider";
import CtnButtons from "./CtnButtons";

export default function ProjectsSection() {
      const { open } = useContactModal();
    
    return (
        <EclipseSection
            height={120}
            gradientStart="#F6FFD2"
            gradientEnd="#F6FFD2"
            includeFooter={false}
            style={{ background: `#fff` }}
        >
            <section className="bg-[#F6FFD2] flex flex-col items-center items-center justify-center px-6" style={{ background: `linear-gradient(180deg, #F6FFD2, #fff)` }}>
                <div className="my-4">
                    <span className="bg-white text-black text-[14px] border-1 p-3 m-4 px-8 border-dashed rounded-full border-primary">Case Studies</span>
                </div>
                <h1 className="text-black font-[700] text-4xl md:text-7xl max-w-[800px] text-center leading-tight my-6">Behind the Scenes <br/>Our Projects</h1>
                <ProjectsCarousel1 />
                {/* <div className="w-[700px]">
                    <ProjectsProgressBanner />
                </div>
                <div className="my-5">
                    <div className="h-[600px] flex gap-10">
                        <img src="/image 23.png" style={{height: '100%', width: '100%', objectFit: 'cover'}} />
                        <img src="/image 23.png" style={{height: '100%', width: '100%', objectFit: 'cover'}} />
                        <img src="/image 23.png" style={{height: '100%', width: '100%', objectFit: 'cover'}} />
                    </div>
                </div> */}
                <CtnButtons />

            </section>
        </EclipseSection>
    );
}
