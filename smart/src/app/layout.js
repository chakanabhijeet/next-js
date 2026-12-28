
// import AppToaster from "@/components/common/app-toaster";
// import "./globals.css";
// import QueryProvider from "@/providers/query-provider";
// import { Inter } from "next/font/google";

// const inter = Inter({
//   subsets: ["latin"],
//   display: "swap",
//   variable: "--font-inter",
// });

// export const metadata = {
//   title: "Smart Monitoring System",
//   description:
//     "A smart monitoring system for efficient management and control of various processes.",
// };

// export default function RootLayout({ children }) {
//   return (
//     <html lang="en" suppressHydrationWarning>
//       <head>
//         {/* 
//           This script runs BEFORE the first paint — synchronously.
//           It reads localStorage and applies the 'dark' class to <html>
//           instantly, so there is zero flash regardless of which page loads.
//           The key 'theme' matches exactly what ThemeToggle uses.
        // */}
//         <script
//           dangerouslySetInnerHTML={{
//             __html: `(function(){try{var t=localStorage.getItem('theme');var d=window.matchMedia('(prefers-color-scheme:dark)').matches;if(t==='dark'||(t===null&&d)){document.documentElement.classList.add('dark')}else{document.documentElement.classList.remove('dark')}}catch(e){}})();`,
//           }}
//         />
//       </head>
//      <body
//   className={`${inter.variable} font-sans antialiased`}
//   suppressHydrationWarning
// >
//   <QueryProvider>{children}</QueryProvider>
//   <AppToaster />
  
// </body>
//     </html>
//   );
// }













import AppToaster from "@/components/common/app-toaster";
import ThemeSync from "@/components/common/theme-sync";
// import CustomCursor from "@/components/common/custom-cursor";
import "./globals.css";
import QueryProvider from "@/providers/query-provider";
import {
  Inter,
  Poppins,
  DM_Sans,
  Plus_Jakarta_Sans,
  Nunito,
  Atkinson_Hyperlegible,
  JetBrains_Mono,
} from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

// preload: false means the browser only downloads these when they are actually used
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-poppins",
  preload: false,
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
  preload: false,
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
  preload: false,
});

const nunito = Nunito({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-nunito",
  preload: false,
});

const atkinson = Atkinson_Hyperlegible({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-atkinson",
  preload: false,
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains",
  preload: false,
});

export const metadata = {
  title: "Smart Monitoring System",
  description:
    "A smart monitoring system for efficient management and control of various processes.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${poppins.variable} ${dmSans.variable} ${jakarta.variable} ${nunito.variable} ${atkinson.variable} ${jetbrains.variable}`}
    >
      <head>
        {/*
          Runs BEFORE the first paint, synchronously.
          1) Theme: applies the 'dark' class from localStorage 'theme'
             ("system" uses Light 7 AM - 7 PM and Dark 7 PM - 7 AM).
          2) Font: applies data-font from the saved 'xoomgrid-appearance'.
          Both are applied instantly, so there is no flash on any page.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'&&t!=='system'){t='system'}var h=new Date().getHours();var d=t==='dark'||(t==='system'&&(h<7||h>=19));document.documentElement.classList.toggle('dark',d)}catch(e){}try{var s=JSON.parse(localStorage.getItem('xoomgrid-appearance'));var f=s&&s.state&&s.state.font;if(f){document.documentElement.setAttribute('data-font',f)}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="font-sans antialiased" suppressHydrationWarning>
        <ThemeSync />
        <QueryProvider>{children}</QueryProvider>
        <AppToaster />
        {/* <CustomCursor /> */}
      </body>
    </html>
  );
}