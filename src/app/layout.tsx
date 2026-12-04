import type {Metadata} from "next";
import {Geist, Geist_Mono} from "next/font/google";
import "./globals.css";
import {ThemeProvider} from "next-themes";
import {SiteHeader} from "@/components/site-header";
import {SiteFooter} from "@/components/site-footer";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Movie Log",
    description: "Your personal movie tracker.",
};

export default function RootLayout({children}: LayoutProps<"/">) {
    return (
        <html
            lang="en"
            suppressHydrationWarning
            className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
        >
        <body className="min-h-screen flex flex-col">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
            <SiteHeader/>
            <main className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col px-4 pt-6 pb-10 sm:px-10 sm:pt-10 sm:pb-16">
                {children}
            </main>
            <SiteFooter/>
        </ThemeProvider>
        </body>
        </html>
    );
}
