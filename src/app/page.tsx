import Header from "@/components/Header";
import ProductSlider from "@/components/ProductSlider";
import WomenShow from "@/components/WomenShow";

export default function Home() {
  return (
    <div className="">
      <Header />
      <ProductSlider category="women" page="women-store" />
      <WomenShow />
    </div>
  );
}
