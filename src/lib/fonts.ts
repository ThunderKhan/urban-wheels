import localFont from "next/font/local";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";

/* -----------------------------------------------------------------------------------------------
 * Geist Fonts (https://vercel.com/font / https://www.npmjs.com/package/geist)
 * -----------------------------------------------------------------------------------------------*/

export const fontSans = GeistSans;

export const fontMono = GeistMono;

/* -----------------------------------------------------------------------------------------------
 * Local Fonts
 * -----------------------------------------------------------------------------------------------*/

export const fontHeading = localFont({
  src: "../../public/fonts/CalSans-SemiBold.woff",
  variable: "--font-heading",
});

// ...
