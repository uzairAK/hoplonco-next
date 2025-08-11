import Image from "next/image";
import Link from "next/link";
import InfoCard from "./InfoCard";
import { CheckCircleIcon, Smile } from "lucide-react";
import EclipseSection from "./EclipseSection";

export default function LeadsSection() {
    const services = [
  "Website Design & Development",
  "UI/UX Designing",
  "Web Maintenance - AMC",
  "Mobile App Design & Development",
  "Digital Marketing",
  "Social Media Marketing - SMM",
  "Google Adwords / PPC Search - SEM",
  "Search Engine Optimization - SEO",
  "Content Marketing",
];

    return (
        <EclipseSection
            height={120}
            gradientStart="#D8FF36"
            gradientEnd="#D8FF36"
            includeFooter={false}
            style={{ background: `transparent` }}
        >
            <section className="bg-[#D8FF36] flex flex-col items-center items-center justify-center px-6">
                <div className="my-4">
                    <span className="bg-white text-[#989898] text-[14px] border-1 p-3 m-4 px-8 border-dashed rounded-full border-primary">Trusted by Industry & Leaders Worldwide</span>

                </div>
                <h1 className="text-black font-[700] text-4xl md:text-7xl max-w-[1100px] text-center leading-tight my-6">Grateful for the Partnership <br/>with Our Esteemed Client</h1>
                <h2 className="text-[#3F3F3F] text-center max-w-[1100px] font-[300] text-[20px]">
                    Enum Digital ( Digits that Define Growth ) - No matter we are building a website for our clients or boosting their business through our marketing strategies - We talk about facts like the website's health score, optimization score(website speed), no. of clicks, no. of leads, cost per lead, and more...
                </h2>
                <div className="my-5">
                    <div className="columns-2">
                        <div className="flex flex-col gap-10 mt-20 max-w-[700px]">
                            <p>At Enum Digital, we confidently deliver the stunning website design & development service in a very discounted price. Our Best and Affordable Web Design Company in UAE will help you grow Traffic, Leads, & Sales.</p>
                            <p>
                                Today, Enum Digital boasts a unique, close-knit team with experts in all facets of internet development: strategic, creative and technical. Our team of website designers and web developers in dubai office are always working towards giving you the best user experience possible.
                            </p>
                            <p>Working from offices in Dubai, Muscat, Middletown, & Karachi. Our team of 100+ full-time staff specializes in delivering the Top-Class Digital Services like</p>
                            <ul className="space-y-3">
                                {services.map((service, index) => (
                                <li key={index} className="flex items-center">
                                    <CheckCircleIcon className="w-6 h-6 flex-shrink-0 mr-2" />
                                    {service}
                                </li>
                                ))}
                            </ul>
                        </div>
                        <Image src={"/leads.png"} height={800} width={800} alt="leads" />
                    </div>
                </div>
                <div className="my-10"></div>

            </section>
        </EclipseSection>
    );
}
