import { Biohazard, Menu } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ImageSlider from "../../components/Image Slider/ImageSlider";
import { handleHorizontalScroll } from "@/utils/handleHorizonatalScroll";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getEachProductData } from "@/services/public/public_api";
import ReviewItemCard from "@/components/Items Cards/ReviewItemCard";
import Drawer from "@/components/Drawer/Drawer"; // ✅ import Drawer

function ProductEachPage() {
  const recentRef = useRef<HTMLDivElement | null>(null);
  const { productId, shopId } = useParams<{ shopId: string; productId: string }>();

  const [tabItemSelected, setTabItemSelected] = useState<string>("All");
  const [drawerOpen, setDrawerOpen] = useState(false); // ✅ Drawer state

  const slides: string[] = [
    "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop&crop=center",
    "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=300&fit=crop&crop=center",
    "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=400&h=300&fit=crop&crop=center",
  ];

  useEffect(() => {
    const scrollHandler = handleHorizontalScroll(recentRef);
    scrollHandler.attach();
    return () => scrollHandler.detach();
  }, []);

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["each-product-data", shopId, productId],
    queryFn: () => getEachProductData(shopId!, Number(productId)),
  });

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error: {error.message}</p>;

  return (
    <div className="bg-white flex flex-col">
      {/* ✅ Drawer */}
      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        items={[
          { label: "Profile" },
          { label: "Orders" },
          { label: "Settings" },
          { label: "Logout", danger: true },
        ]}
      />

      {/* Header */}
      <header className="flex flex-col gap-5 w-full p-5 absolute top-0 z-20">
        <div className="flex justify-between items-center">
          <div className="flex justify-center items-center gap-3 bg-white p-2 rounded-3xl">
            <div className="flex justify-center items-center text-white rounded-full w-10 h-10 bg-blue-800">
              <Biohazard />
            </div>
            <div className="font-semibold text-xl">MIG Store</div>
          </div>

          {/* ✅ Menu opens drawer */}
          <div
            className="flex items-center justify-center rounded-full bg-white h-10 w-10 cursor-pointer"
            onClick={() => setDrawerOpen(true)}
          >
            <Menu />
          </div>
        </div>
      </header>

      {/* Slider */}
      <ImageSlider
        slides={slides}
        height="h-90"
        dotBGColor="#D2E830"
        autoPlayInterval={3000}
        datatype="String[]"
      />

      {/* Tabs */}
      <div
        className="flex bg-white mt-5 overflow-x-scroll cursor-pointer justify-start font-medium text-[#00000080] sticky top-0 z-10"
        style={{ scrollbarWidth: "none" }}
      >
        {["All", "Description", "Reviews"].map((tab) => (
          <a
            key={tab}
            href={`#${tab}`}
            className={`p-3 ${tabItemSelected === tab ? "text-black" : ""}`}
            onClick={() => setTabItemSelected(tab)}
          >
            {tab}
            <div
              className={`${
                tabItemSelected === tab
                  ? "h-1 bg-black rounded-2xl transition-all duration-400"
                  : ""
              }`}
            ></div>
          </a>
        ))}
      </div>

      {/* Content */}
      <div className="px-5">
        <div id="All" className="flex flex-col mb-20 scroll-mt-[50px]">
          <span className="font-semibold text-xl">{data.name}</span>
          <span
            id="Description"
            className="text-[13px] text-[#818181] scroll-mt-[50px]"
          >
            {data.description}
          </span>

          <div className="flex gap-2 mt-3 items-center">
            <span className="font-semibold text-[17px]">${data.price}</span>
            {data.offerPrice && (
              <span className="font-semibold text-[15px] text-[#818181]">
                <s>${data.offerPrice}</s>
              </span>
            )}
          </div>

          <div
            id="Reviews"
            className="flex flex-col gap-3 mt-5 scroll-mt-[60px]"
          >
            <span className="text-[#818181] text-sm">Reviews</span>
            {[...Array(10)].map((_, i) => (
              <ReviewItemCard
                key={i}
                name="Ankur kumar"
                review="The product is good and durable"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductEachPage;
