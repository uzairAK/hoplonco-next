"use client";
import Image from "next/image";
import Link from "next/link";
import ClientsMarquee from "./ClientsMarquee";
import { useContactModal } from "@/app/providers/ContactModalProvider";

const logos = [
  "/clients/logo-2.png",
  "/clients/logo-3.png",
  "/clients/logo-9.png",
  "/clients/logo-10.png",
  "/clients/logo-12.png",
  "/clients/logo-14.png",
  "/clients/logo-18.png",
  "/clients/logo-20.png",
  "/clients/logo-22.png",
  "/clients/logo-23.png",
  "/clients/logo-25.png",
  "/clients/logo-28.png",
  "/clients/logo-30.png",
  "/clients/logo-31.png",
  "/clients/logo-32.png",
];

export default function ClientsSection() {
      const { open } = useContactModal();
    
    return (
        <section className="bg-white flex flex-col items-center items-center justify-center px-6 my-6">
            <div className="mt-0 my-4">
                <span className="text-[#989898] text-[14px] border-1 p-3 m-4 px-md-8 border-dashed rounded-full">Trusted by Industry & Leaders Worldwide</span>

            </div>
            <h1 className="font-[700] text-4xl text-4xl md:text-7xl max-w-[1100px] text-center leading-tight my-6">Grateful for the Partnership with Our Esteemed Client</h1>
            <h2 className="text-[#888888] text-center max-w-[800px] font-[300] text-[20px]">
                We are proud to partner with a valued client whose trust and collaboration drive us to deliver excellence.
                Their vision and commitment inspire us to continuously improve and provide top-quality solutions.
            </h2>
            <div className="my-10 w-screen">
                <ClientsMarquee logos={logos} speedSec={20} />
            </div>
            <div className="hidden md:flex space-x-2 text-black font-medium my-10">
                <Link
                    href="/contact"
                    className="text-white border border-black bg-black px-4 py-2 rounded-full text-sm hover:bg-white hover:text-black transition"
                >
                    Talk To Our Expert
                </Link>
                <Link
                    href="#"
                    onClick={open}
                    className="text-black border border-primary px-4 py-2 rounded-full text-sm hover:bg-white hover:text-black transition"
                >
                    Get a Quote
                </Link>

            </div>

        </section>
    );
}
