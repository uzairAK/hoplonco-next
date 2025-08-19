import React from 'react';
import EclipseSection from './EclipseSection';
import Link from 'next/link';
import Image from 'next/image';

const LocationSection = () => {
  return (
    <EclipseSection
      height={120}
      gradientStart="#000"
      gradientEnd="#000"
      includeFooter={false}
      style={{ backgroundColor: '#fff' }}
    >
      <section className="bg-black flex flex-col items-center items-center justify-center px-6 ">
            <div className="my-4">
                <span className="text-primary text-[14px] border-1 p-3 m-4 px-8 border-dashed rounded-full border-primary">View Our Locations</span>

            </div>
            <h1 className="text-white font-[700] text-4xl md:text-7xl max-w-[800px] text-center leading-tight my-6">Your Dream Website, Made Reality</h1>
            <h2 className="text-[#979595] text-center max-w-[800px] font-[300] text-[20px] mb-10">
                We provide bespoke solutions that bridge the gap between commercial possibilities and creative resolution, while delivering effectiveness for our clients.
            </h2>
            <div className="my-10 max-w-[1200px]">
              <Image src={"/locations-2.svg"} height={570} width={1443} alt='locations' />
            </div>

        </section>
    </EclipseSection>
  );
};

export default LocationSection;
