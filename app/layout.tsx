import type { Metadata } from "next";
import "./globals.css";
export const metadata:Metadata={
  title:"Cozy Vintage Vibes | Art for a Softer Home",
  description:"Explore a premium immersive 3D gallery of printable wall art.",
  icons:{icon:"/logo/cvvlogo.png",shortcut:"/logo/cvvlogo.png",apple:"/logo/cvvlogo.png"}
};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
