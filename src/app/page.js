import ClientsSection from "@/components/ClientsSection";
import ContactModal from "@/components/ContactModal";
import CopyrightSection from "@/components/CopyrightSection";
import Eclipse from "@/components/Eclipse";
import EclipseHeader from "@/components/EclipseHeader";
import FloatingButtons from "@/components/FloatingButtons";
import HeroSection from "@/components/HeroSection";
import HeroSection2 from "@/components/HeroSection2";
import RightSideFab from "@/components/ightSideFab";
import IndustriesSection from "@/components/IndustriesSection";
import LeadsSection from "@/components/Leads";
import LocationSection from "@/components/LocationSection";
import Navbar from "@/components/Navbar";
import OtherServicesSection from "@/components/OtherServicesSection";
import ProjectsSection from "@/components/Projects";
import RightActionRail from "@/components/RightActionRail";
import TechnologiesSection from "@/components/TechnologiesSection";
import WebsiteDevelopmentSection from "@/components/WebsiteDevelopmentSection";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection2 />
      {/* <FloatingButtons /> */}
      {/* <RightActionRail
        whatsappNumber="1234567890"
        phoneNumber="+1234567890"
        // onCallbackClick={open} // uncomment to trigger your modal
      /> */}
      <RightSideFab
        whatsappNumber="971505452643"
        phoneNumber="+971505452643"
        // onCallbackClick={open} // use this to open your modal instead of tel:
      />
      {/* <div className="relative">
  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-[1600px] h-[300px] bg-gradient-to-t from-white to-primary rounded-full blur-2xl opacity-70 z-0" />
  <div className="relative z-10">
  </div>
</div> */}
      {/* <div className="relative">
  <img
    src="/Ellipse 21.svg"
    alt=""
    className="absolute -bottom-20 left-1/2 transform -translate-x-1/2 w-full h-auto z-0 pointer-events-none"
    style={{objectFit: 'cover'}}
  />
</div> */}
      <div className="max-w-[2080px] mx-auto -mt-30">
        <div className="h-40 relative w-full aspect-[16/9]">
          <img
            src="/Frame 13.svg"
            alt=""
            className="absolute md:-top-100 w-full h-auto z-0 pointer-events-none"
            style={{ objectFit: 'cover' }}
          />
          {/* <img
            src="/Ellipse 21.png"
            alt=""
            className="absolute md:-top-70 w-full h-auto z-0 pointer-events-none blur-2"
            style={{ objectFit: 'cover' }}
          />
          <img
            src="/Ellipse 20.png"
            alt=""
            className="absolute md:-top-60 w-full h-auto z-1 pointer-events-none"
            style={{ objectFit: 'cover' }}
          /> */}

        </div>
        <div className="relative z-10 mt-0">
          <ClientsSection />
        </div>
      </div>
      <div className="relative mt-0">
        <div className="relative z-10">
          <EclipseHeader height={120} gradientStart="#000" gradientEnd="#000" id={"website"} />
          <WebsiteDevelopmentSection />
        </div>
      </div>
      
      <TechnologiesSection />
      <div className="hidden md:flex relative h-30 md:h-60 mx-auto">
        <Image className="absolute -bottom-20 md:-bottom-60" src={"/Isolation_Mode.svg"} height={844} width={2036} alt="Isolation_Mode" />
      </div>
      <LeadsSection />
      <OtherServicesSection />
      {/* <div className="h-1 block bg-white" /> */}
      <IndustriesSection />
      <ProjectsSection />
      <LocationSection />
      <CopyrightSection />
      {/* <ContactModal isOpen={true} /> */}



    </>
  );
}
