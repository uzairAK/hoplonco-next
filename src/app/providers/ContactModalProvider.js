'use client';

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from "lucide-react";
import Link from 'next/link';

const ContactModalCtx = createContext(null);

export function useContactModal() {
  const ctx = useContext(ContactModalCtx);
  if (!ctx) throw new Error('useContactModal must be used within ContactModalProvider');
  return ctx;
}

export default function ContactModalProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <ContactModalCtx.Provider value={{ open, close, isOpen }}>
      {children}
      {mounted && createPortal(<ContactModal isOpen={isOpen} onClose={close} />, document.body)}
    </ContactModalCtx.Provider>
  );
}

function ContactModal({ isOpen, onClose }) {
  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState(null);
  useEffect(() => {
    const handler = (e) => e.key === 'Escape' && onClose();
    if (isOpen) window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isOpen, onClose]);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    // const formData = new FormData(e.currentTarget);
    // // Optional: POST to API route
    // await fetch('/contact/send', { 
    //   method: 'POST',
    //   // headers: { "Content-Type": "application/json" },
    //   body: formData 
    // });
    // onClose();
    const payload = Object.fromEntries(new FormData(e.currentTarget).entries());

    try {
      const res = await fetch('https://www.hoplonco.com/api/contact/send', {
        method: 'POST',
        mode: 'cors',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Failed to send');
      onClose();
    } catch (err) {
      setError(err.message || 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className={[
        "fixed inset-0 z-50 flex items-center justify-center",
        "transition-opacity duration-300",
        isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
      ].join(' ')}
      aria-hidden={!isOpen}
    >
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      <div
        role="dialog"
        aria-modal="true"
        className={[
          "absolute inset-0 z-10 mx-auto w-screen rounded-lg bg-white p-5 shadow-xl",
          "transition-all duration-300",
          isOpen ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-2 scale-[0.98]"
        ].join(' ')}
      >
        <div className="relative">
          {/* <h2 className="text-lg font-semibold">Contact us</h2> */}
          <div className="absolute right-3 md:right-32 space-x-2 flex">
            <Link
            href="https://api.whatsapp.com/send/?phone=%2B971505452643&text&type=phone_number&app_absent=0"
            className="text-white bg-black border border-black px-4 py-2 rounded-full text-sm hover:bg-white hover:text-black transition my-auto"
            >
            Talk To Our Expert
            </Link>
          <div onClick={onClose} className="rounded-full hover:bg-gray-100 bg-[#D8FF36] cursor-pointer">
            <button className="m-2 cursor-pointer" aria-label="Close"><X /></button>
          </div>

          </div>
        </div>
        <div className="flex flex-col items-center items-center justify-center px-6 mt-8">
            <h1 className="text-black font-[700] text-4xl md:text-[50px] w-full text-center leading-tight my-6">Get a FREE Consultation<br/>
                and Quote Now!
            </h1>
            <h2 className="text-[#888888] text-center w-full font-[300] text-[20px]">
                We are proud to partner with a valued client whose trust and collaboration drive us to deliver excellence.<br/>
Their vision and commitment inspire us to continuously improve and provide top-quality solutions. 
            </h2>
            <form className="mt-6 space-y-4 w-full" onSubmit={handleSubmit}>
                <div className="flex flex-col lg:flex-row flex-wrap gap-6">
                    <div className='flex-1'>
                        {/* <label className="mb-1 block text-sm font-medium">Name</label> */}
                        <input name="name" type="text" placeholder="Enter your name" className=" w-full rounded-full border border-gray-300 px-8 py-4 text-sm outline-none focus:ring-2 focus:ring-black/20 bg-[#F3F3F3]" required />
                    </div>
                    <div className='flex-1'>
                        {/* <label className="mb-1 block text-sm font-medium">Name</label> */}
                        <input name="email" type="email" placeholder="Enter your email" className=" w-full rounded-full border border-gray-300 px-8 py-4 text-sm outline-none focus:ring-2 focus:ring-black/20 bg-[#F3F3F3]" required />
                    </div>
                    <div className='flex-1'>
                        {/* <label className="mb-1 block text-sm font-medium">Name</label> */}
                        <input name="tel" type="text" placeholder="Enter your number" className=" w-full rounded-full border border-gray-300 px-8 py-4 text-sm outline-none focus:ring-2 focus:ring-black/20 bg-[#F3F3F3]" required />
                    </div>

                </div>
            <button type="submit" disabled={submitting} className="w-full rounded bg-black px-8 py-4 my-4 text-white font-medium text-xl bg-black rounded-full transition-opacity hover:opacity-90">
                {submitting ? 'Sending…' : 'Submit'}
            </button>
            </form>
        </div>


      </div>
    </div>
  );
}
