"use client";

import { useState } from "react";
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import SideBar from "../components/sidebar";
import Page from "./page";
import HasilBar from "../components/hasilbar";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

const futura = localFont({
  src: "./fonts/Futura Light font.ttf",
  variable: "--font-futura",
  weight: "100 900",
})

const archivoblack = localFont({
  src: "./fonts/ArchivoBlack-Regular.ttf",
  variable: "--font-futura",
  weight: "100 900",
})

const livvic = localFont({
  src: "./fonts/Livvic-ExtraLight.ttf",
  variable: "--font-livvic",
  weight: "100 900",
})

const livvicreg = localFont({
  src: "./fonts/Livvic-Regular.ttf",
  variable: "--font-livvicreg",
  weight: "100 900",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedZip, setSelectedZip] = useState<File | null>(null);

  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} ${futura.variable} ${archivoblack.variable} ${livvic.variable} ${livvicreg.variable}antialiased`}>
        <div className="flex">
          <SideBar onFileSelect={setSelectedFile} onZipSelect={setSelectedZip} />
          <HasilBar selectedFile={selectedFile} selectedZip={selectedZip} />
          <Page></Page>
          <main>{children}</main>
        </div>
      </body>
    </html>
  );
}