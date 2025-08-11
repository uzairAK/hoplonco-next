// // components/RightActionRail.tsx
// "use client";

// import { FaWhatsapp } from "react-icons/fa";
// import { IoCallOutline } from "react-icons/io5";
// import { HiOutlineUserCircle } from "react-icons/hi2";

// export default function RightActionRail({
//   whatsappNumber = "1234567890",
//   phoneNumber = "+1234567890",
//   onCallbackClick,
// }) {
//   const waHref = `https://wa.me/${whatsappNumber}`;

//   return (
//     <div className="fixed right-3 md:right-4 top-1/3 z-[9999] flex flex-col items-center gap-3 select-none">
//       {/* WhatsApp square */}
//       <a
//         href={waHref}
//         target="_blank"
//         rel="noopener noreferrer"
//         aria-label="Chat on WhatsApp"
//         className="w-12 h-12 md:w-14 md:h-14 rounded-[14px] bg-[#25D366] shadow-[0_6px_20px_rgba(0,0,0,0.25)] grid place-items-center transition-transform hover:scale-110"
//       >
//         <FaWhatsapp className="w-6 h-6 md:w-7 md:h-7 text-white" />
//       </a>

//       {/* Grey contact square */}
//       <a
//         href="#contact"
//         aria-label="Contact"
//         className="w-12 h-12 md:w-14 md:h-14 rounded-[14px] bg-[#CFCFCF] shadow-[0_6px_20px_rgba(0,0,0,0.20)] grid place-items-center transition-transform hover:scale-110"
//       >
//         <HiOutlineUserCircle className="w-7 h-7 md:w-8 md:h-8 text-[#6B6B6B]" />
//       </a>

//       {/* Neon Call Back pill */}
//       <button
//         aria-label="Request a Call Back"
//         onClick={
//           onCallbackClick
//             ? onCallbackClick
//             : () => (window.location.href = `tel:${phoneNumber}`)
//         }
//         className="relative w-12 md:w-14 h-40 md:h-44 rounded-full bg-[#D8FF52] shadow-[0_8px_24px_rgba(0,0,0,0.25)] flex items-center justify-center transition-transform hover:scale-105"
//       >
//         {/* Vertical text (reads like the screenshot) */}
//         <span className="absolute inset-0 flex items-center justify-center">
//           <span className="font-semibold text-black text-[12px] md:text-[13px] tracking-wide rotate-90">
//             Call Back
//           </span>
//         </span>

//         {/* Little phone icon bubble at bottom */}
//         <span className="absolute bottom-2 left-1/2 -translate-x-1/2 w-7 h-7 md:w-8 md:h-8 rounded-full bg-black/80 grid place-items-center">
//           <IoCallOutline className="text-white w-4 h-4 md:w-5 md:h-5" />
//         </span>
//       </button>
//     </div>
//   );
// }

// components/RightActionRail.tsx
// "use client";

// import { FaWhatsapp } from "react-icons/fa";
// import { BiHeadphone } from "react-icons/bi";
// import { IoCallOutline } from "react-icons/io5";


// export default function RightActionRail({
//   whatsappNumber = "971500000000",
//   phoneNumber = "+971500000000",
//   onCallbackClick,
// }) {
//   const wa = `https://wa.me/${whatsappNumber}`;

//   return (
//     <div
//       className="
//         fixed top-[26vh] right-[10px] z-[9999]
//         flex flex-col items-end gap-[10px]
//       "
//     >
//       {/* WhatsApp (rounded square) */}
//       <a
//         href={wa}
//         target="_blank"
//         rel="noopener noreferrer"
//         aria-label="Chat on WhatsApp"
//         className="
//           w-[56px] h-[56px] rounded-[16px]
//           bg-[#25D366]
//           shadow-[0_10px_30px_rgba(0,0,0,0.35)]
//           ring-1 ring-white/40
//           grid place-items-center
//           transition-transform hover:scale-110
//         "
//       >
//         <FaWhatsapp className="w-[26px] h-[26px] text-white" />
//       </a>

//       {/* Grey support icon (rounded square, smaller) */}
//       <a
//         href="#contact"
//         aria-label="Contact"
//         className="
//           w-[56px] h-[56px] rounded-[16px]
//           bg-[#C8C8C8]
//           shadow-[0_10px_30px_rgba(0,0,0,0.25)]
//           ring-1 ring-white/35
//           grid place-items-center
//           transition-transform hover:scale-110
//         "
//       >
//         <BiHeadphone className="w-[28px] h-[28px] text-[#6A6A6A]" />
//       </a>

//       {/* Tall neon Call Back pill */}
//       <button
//         aria-label="Request a Call Back"
//         onClick={
//           onCallbackClick
//             ? onCallbackClick
//             : () => (window.location.href = `tel:${phoneNumber}`)
//         }
//         className="
//           relative
//           w-[56px] h-[220px]
//           rounded-[18px]
//           bg-[#D8FF52]
//           shadow-[0_12px_34px_rgba(0,0,0,0.35)]
//           ring-1 ring-black/10
//           overflow-visible
//           transition-transform hover:scale-[1.03]
//         "
//       >
//         {/* vertical label */}
//         <span
//           className="
//             absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
//             rotate-90
//             text-[13px] font-semibold tracking-[0.06em] text-black
//           "
//         >
//           Call Back
//         </span>

//         {/* phone icon bubble (bottom center) */}
//         <span
//           className="
//             absolute bottom-[10px] left-1/2 -translate-x-1/2
//             w-[34px] h-[34px] rounded-full
//             bg-black/85
//             grid place-items-center
//           "
//         >
//           <IoCallOutline className="w-[18px] h-[18px] text-white" />
//         </span>
//       </button>
//     </div>
//   );
// }


// components/FloatingActionButtons.tsx
"use client";

import Image from "next/image";

export default function FloatingActionButtons({
  whatsappNumber = "971500000000",
  phoneNumber = "+971500000000",
  onCallbackClick,
}) {
  const waHref = `https://wa.me/${whatsappNumber}`;

  return (
    <div className="fixed top-[26vh] right-[10px] z-[9999] flex flex-col items-center gap-[10px]">
      {/* WhatsApp */}
      <a href={waHref} target="_blank" rel="noopener noreferrer">
        <Image
          src="/whatsapp-btn.svg"
          alt="WhatsApp"
          width={56}
          height={56}
          className="hover:scale-110 transition-transform"
        />
      </a>

      {/* Contact */}
      <a href="#contact">
        <Image
          src="/contact-btn.svg"
          alt="Contact"
          width={56}
          height={56}
          className="hover:scale-110 transition-transform"
        />
      </a>

      {/* Call Back (SVG pill) */}
      <button
        onClick={
          onCallbackClick
            ? onCallbackClick
            : () => (window.location.href = `tel:${phoneNumber}`)
        }
        className="hover:scale-105 transition-transform"
      >
        <Image
          src="/callback-btn.svg" // export this from your design as well
          alt="Call Back"
          width={56}
          height={220}
        />
      </button>
    </div>
  );
}

