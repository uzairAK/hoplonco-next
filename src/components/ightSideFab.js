// components/RightSideFab.tsx
"use client";

import { FaWhatsapp } from "react-icons/fa";
import { BiPhone, BiPhoneCall } from "react-icons/bi";
import { IoCallOutline } from "react-icons/io5";
import Image from "next/image";
import { useContactModal } from "@/app/providers/ContactModalProvider";

export default function RightSideFab({
  whatsappNumber = "971500000000",
  phoneNumber = "+971500000000",
  onCallbackClick,
}) {
  const waHref = `https://wa.me/${whatsappNumber}`;
  const { open } = useContactModal();

  return (
    <div className="fixed z-[9999] right-0 md:right-0 top-[26vh] flex flex-col items-end gap-0">
      {/* WhatsApp button */}
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="
    relative
    w-[56px] h-[56px]
    rounded-tl-[18px]
    overflow-hidden
    ring-1 ring-white/40
    bg-[#50ea08]
    flex items-center gap-2
    pr-3
    transition-all duration-300 ease-in-out
    hover:w-[230px]
  "
      >
        {/* <Image
    src="/image 25.svg"
    alt="whatsapp"
    fill
    style={{ objectFit: 'cover' }}
  /> */}
        <div className="w-[56px] h-[56px] flex items-center justify-center flex-shrink-0">
          <Image src="/image 25.svg" alt="whatsapp" width={56} height={56} />
        </div>
        <span className="text-white text-xl font-medium whitespace-nowrap">
          {phoneNumber}
        </span>
      </a>

      {/* Contact/Support button */}
      <a
        href={`tel:${phoneNumber}`}
        aria-label="Contact"
        className="
          relative
          w-[56px] h-[56px]
          rounded-bl-[18px] 
          overflow-hidden
          bg-[#989898]
          ring-1 ring-white/35
          flex items-center gap-2
    pr-3
    transition-all duration-300 ease-in-out
    hover:w-[230px]
        "
      >
        <div className="w-[54px] h-[34px] flex items-center justify-center flex-shrink-0">
          <Image
            src="/Asset 6.svg"
            alt="whatsapp"
            width={34}
            height={34}
          />

        </div>
        <span className="text-white text-xl font-medium whitespace-nowrap">
          {phoneNumber}
        </span>
        {/* <BiPhoneCall className="w-7 h-7 text-[#6A6A6A]" /> */}
      </a>

      {/* Call Back pill — right edge straight, outer edge rounded */}
      <button
        aria-label="Request a Call Back"
        onClick={
          open
          // onCallbackClick
          //   ? onCallbackClick
          //   : () => (window.location.href = `tel:${phoneNumber}`)
        }
        className="
          relative
          top-4
          w-[56px] h-[220px]
          bg-[#D8FF52]
          rounded-l-[18px]  /* only LEFT corners rounded */
          /* right edge is square because it's touching the window */
          
          ring-1 ring-black/10
          flex items-center justify-center
          right-0
          cursor-pointer
        "
        style={{ clipPath: "inset(0 0 0 0)", background: 'linear-gradient(180deg, #D8FF36, #829920)' }} /* keeps edges crisp */
      >
        {/* Vertical label */}
        <span
          className="
  rotate-270
  font-bold
  text-[20px]
  tracking-[0.06em]
  text-black
  whitespace-nowrap
  relative
  bottom-4
  left-1
">
          Call Back
        </span>

        {/* Phone bubble at bottom */}
        <span className="absolute bottom-[20px] left-1/2 -translate-x-1/2 w-[34px] h-[34px] rounded-full grid place-items-center">
          <Image className="rotate-270" src={"/call-headphone.svg"} alt="call-headphone" height={34} width={34} />
          {/* <IoCallOutline className="text-white w-[18px] h-[18px]" /> */}
        </span>
      </button>
    </div>
  );
}

