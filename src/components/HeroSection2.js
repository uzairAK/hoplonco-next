import Image from "next/image";

export default function HeroSection() {
    return (
        <section className="relative bg-black text-white min-h-screen md:min-h-[600px] items-center justify-center overflow-hidden">

            {/* Headline Text (Behind All Images) */}
            {/* <div className="absolute z-0 top-1/5 text-center max-w-5xl">
        <h1 className="text-6xl md:text-8xl font-bold leading-[80px]"> */}

            {/* <div className="absolute z-0 top-1/5 text-center max-w-5xl mt-5">
                <h1 className="text-6xl md:text-8xl font-bold leading-[80px]">
                    Best Website
                    <span className="text-lime-400"> Design</span>
                    <br />
                    <span className="text-lime-400">& Development</span> <br />
                    Agency in Dubai, UAE
                </h1>
            </div> */}

            <div className="relative z-10 flex flex-col md:flex-row justify-between w-full max-w-[1800px] mt-0 gap-2 mx-auto">
                {/* Floating Group: Statue + City */}
                <div className="relative z-10  flex flex-col items-center justify-center mx-auto mt-10 md:mt-0 w-full">
                    <div className="relative z-0 top-0 text-center w-[1400px] -mt-0 hidden md:block z-2">
                        {/* <div className="absolute">

                            <h1 className="text-4xl md:text-7xl/[80px] lg:text-8xl/[80px] font-bold scale-[0.95] t-stroke z-1">
                                Best Website
                                <span > Design</span>
                                <br />
                                <span >& Development</span> <br />
                                Agency in Dubai, UAE
                            </h1>
                        </div> */}

                        <div className="absolute z-0 top-1/5 text-center w-full -mt-0 hidden md:block">
                            <h1 className="text-4xl md:text-7xl/[80px] lg:text-8xl/[80px] font-bold scale-[0.95]">
                                Best Website
                                <span className="text-primary"> Design</span>
                                <br />
                                <span className="text-primary">& Development</span> <br />
                                Agency in Dubai, UAE
                            </h1>
                        </div>
                        {/* Statue */}

                        {/* City (partially covering bottom of statue) */}
                        <div className="relative w-[90%] md:w-[60%] mx-auto animate-float will-change-transform z-1">
                            <Image
                                src="/statue.png"
                                alt="VR Statue"
                                width={912}
                                height={802}
                                className="mx-auto"
                            />
                            <Image
                                src="/city.png"
                                alt="Dubai City"
                                width={910}
                                height={664}
                                className="mx-auto -mt-[34%]"
                            />
                        </div>
                    </div>
                    <div className="absolute top-[45%] w-[94%] flex justify-between z-3">
                        {/* Left Paragraph */}
                        <div className="max-w-[380px] text-left leading-tight w-full text-[22px] hidden md:block">
                            <p>
                                Looking for Award Winning Website Designs and Web Development Company in Dubai?
                            </p>
                        </div>
                        {/* Right Paragraph */}
                        <div className="max-w-[300px] text-left leading-tight w-full text-[16px] hidden md:block">
                            <p>
                                Dubai’s 1st Digital Experiential based Website Design & Development Company.
                                No more B2B or B2C, we focus on H2H.
                                Our Highly skilled Website designers and Web Developers in Dubai, UAE will help you grow Traffic, Leads, & Sales.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="absolute z-0 top-1/5 text-center w-full -mt-0 block md:hidden">
                    <h1 className="text-4xl md:text-7xl/[80px] lg:text-9xl/[111px] font-bold scale-[0.95]">
                        Best Website
                        <span className="text-primary"> Design</span>
                        <br />
                        <span className="text-primary">& Development</span> <br />
                        Agency in Dubai, UAE
                    </h1>
                    {/* City (partially covering bottom of statue) */}
                    <div className="relative w-[90%] md:w-[60%] mx-auto animate-float will-change-transform z-1">
                        <Image
                            src="/statue.png"
                            alt="VR Statue"
                            width={912}
                            height={802}
                            className="mx-auto"
                        />
                        <Image
                            src="/city.png"
                            alt="Dubai City"
                            width={910}
                            height={664}
                            className="mx-auto -mt-[34%]"
                        />
                    </div>
                </div>
            </div>



            {/* Optional: Gradient background */}
            {/* <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-primary to-transparent z-0" style={{borderRadius: 1150}} /> */}
        </section>
    );
}
