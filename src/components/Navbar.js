'use client';
import Image from 'next/image';
import Link from 'next/link';
import logo from '../../public/logo-main.png'; // Make sure this matches your actual logo path
import { useContactModal } from '../app/providers/ContactModalProvider'; // adjust path if needed

export default function Navbar() {
  const { open } = useContactModal();
  return (
    <header className="sticky md:absolute top-0 left-0 w-full z-50 bg-black md:bg-transparent">
      {/* <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between"> */}
      <div className="max-w-8xl mx-auto px-4 md:px-16 py-5 flex flex-col md:flex-row items-center justify-center md:justify-between">
        {/* Logo */}
        <Link href="/">
          <Image src={logo} alt="Hoplonco Logo" className="h-20 w-auto" />
        </Link>

        {/* Navigation */}
        {/* <nav className="hidden md:flex space-x-8 text-white font-medium">
          <Link href="/">Home</Link>
          <Link href="#features">Features</Link>
          <Link href="#how-it-works">How it works</Link>
          <Link href="#testimonials">Testimonials</Link>
          <Link href="/contact">Contact</Link>
        </nav> */}

        {/* CTA */}
        <nav className="flex space-x-2 text-white font-medium theme-btn">
            <Link
            href="https://api.whatsapp.com/send/?phone=%2B971505452643&text&type=phone_number&app_absent=0"
            className="text-white border border-primary px-4 py-2 rounded-full text-sm hover:bg-white hover:text-black transition w-42 text-center"
            data-text="Talk To Our Expert"
            >
              <span>Talk To Our Expert</span>
            
            </Link>
            <Link
            href="#"
            onClick={open}
            className="text-black border bg-white border-white px-4 py-2 rounded-full text-sm hover:bg-primary hover:text-black transition w-42 text-center"
            data-text="Get a Qoute"
            >
              <span>Get a Quote</span>
            
            </Link>

        </nav>
      </div>
    </header>
  );
}
