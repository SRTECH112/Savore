import Image from "next/image";
import { Hero } from "@/components/home/Hero";
import { SignatureDishes } from "@/components/home/SignatureDishes";
import { FeaturedChef } from "@/components/home/FeaturedChef";
import { Testimonials } from "@/components/home/Testimonials";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <SignatureDishes />
      <FeaturedChef />
      <Testimonials />
    </div>
  );
}
