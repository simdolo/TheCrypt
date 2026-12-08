
import Merch from "@/components/Merch";
import MerchHero from "@/components/MerchHero";
import MerchOrder from "@/components/MerchOrder";

export default function MerchPage() {
  return (
    <main>
      <MerchHero />
      <Merch />
      <MerchOrder />
    </main>
  );
}