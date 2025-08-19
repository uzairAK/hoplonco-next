import React from 'react';
import EclipseSection from './EclipseSection';
import Link from 'next/link';
import Image from 'next/image';
import EclipseHeader from './EclipseHeader';

const CopyrightSection = () => {
  return (
    <EclipseSection
      height={120}
      gradientStart="#D8FF36"
      gradientEnd="#D8FF36"
      includeFooter={false}
      style={{ backgroundColor: '#000' }}
    >
        <img
          src="/HOPLON & CO.svg"
          alt=""
          className="absolute bottom-0 w-full h-auto z-0 pointer-events-none opacity-5"
          style={{ objectFit: 'cover' }}
        />
      <section className="bg-[#D8FF36] flex flex-col items-center items-center justify-center px-6 ">
            <Image className='-mt-0 filter grayscale brightness-0' src={"/logo-main 2.png"} width={300} height={100} alt='logo' />
            {/* <h2 className='my-2'>
                DISCLAIMER
            </h2>
            <h2 className="text-black text-center w-[920px] font-[300] text-[13px] mb-10">
                All third-party company names, brand names, trademarks, and logos featured on this website are the property of their respective owners. Hoplon & Co. does not claim any ownership or association with these third-party assets and has no control over the content or materials they represent. Any resemblance to content found elsewhere on the internet is purely coincidental.
            </h2>
            <h2 className="text-black text-center w-[920px] font-[300] text-[13px] mb-10">
                All logos, trademarks, designs, layouts, content, service marks, photos, and related materials mentioned or displayed on this website and in any associated proposals are the property of their respective copyright holders. These items are used solely for reference, demonstration, or to reflect the collective experience of our team, collaborators, contractors, or affiliates.
            </h2>
            <h2 className="text-black text-center w-[920px] font-[300] text-[13px] mb-10">
                Hoplon & Co. is an independent entity and is not affiliated with any third-party brands unless explicitly stated.
            </h2> */}
            {/* <h2 className='w-full text-center border-1 rounded-full p-2 text-white bg-black border-black'>© 2025 Hoplon & Co. All rights reserved.</h2> */}
            <h2 className='my-5 text-center border-1 rounded-full p-2 text-black'>© 2025 Hoplon & Co. All rights reserved.</h2>
            <div className='h-10'></div>

        </section>
    </EclipseSection>
  );
};

export default CopyrightSection;
