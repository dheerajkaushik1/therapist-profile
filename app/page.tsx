import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Section2 from "@/components/Section2";
import Section3 from "@/components/Section3";
import Sction4 from "@/components/Section4";
import Section5 from "@/components/Section5";
import Section6 from "@/components/Section6";
import Section7 from "@/components/Section7";
import Section8 from "@/components/Section8";
import Section9 from "@/components/Section9";
import Image from "next/image";
import "./globals.css";
import Office from "@/components/Office";

export default function Home() {
  return (
    <main>
      <Hero />
      <Section2 />
      <Section3 />
      <Sction4 />
      <Section5 />
      <Office />
      <Section6 />
      <Section7 />
      <Section8 />
      <Section9 />
      <Footer />
    </main>
  );
}
