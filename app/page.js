import Albums from "@/components/Albums";
import Members from "@/components/Members";
import Band from "@/components/Band";
import GrandMask from "@/components/GrandMask";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifest";

export default function Home() {
  return (
    <div>
      <Hero />
      <Band />
      <Albums />
      <Members />
    </div>
  );
}
