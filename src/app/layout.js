import { Geist, Geist_Mono, Epilogue } from "next/font/google";
import "../styles/globals.css";
import ContactModalProvider from "./providers/ContactModalProvider";

 
export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  // Also supported but less commonly used
  // interactiveWidget: 'resizes-visual',
}

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const epilogue = Epilogue({
  variable: "--font-epilogue",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: 'Transforming the Marketing Universe - Hoplon & Co',
    template: '%s - Hoplon & Co',
  },
  description: 'Hoplon & Co',
  keywords: 'Hoplon & Co',
  authors: [{ name: 'Hoplon & Co' }],
  robots: 'index,follow',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Fonts and meta tags handled by Next.js metadata */}
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css?family=Epilogue:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap"
        />
        <link rel="preconnect" href="https://fonts.gstatic.com/" crossOrigin="" />
      </head>
      <body className={epilogue.className}>
        <ContactModalProvider >
          {children}
        </ContactModalProvider>
      </body>
      {/* <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body> */}
    </html>
  );
}
