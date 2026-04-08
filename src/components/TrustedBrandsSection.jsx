import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  brandOrder,
  trustedBrandsData,
} from "../data/storeData";
import { resolveCard, slugify } from "../data/appCore";
function ProductCard({ item, onClick }) {
  return (
    <button
      type="button"
      onClick={() => onClick(item)}
      className="group flex h-full w-full rounded-[18px] border border-[#e7edf4] bg-white px-5 py-5 text-left shadow-[0_6px_18px_rgba(15,23,42,0.05)] transition duration-300 hover:-translate-y-[2px] hover:shadow-[0_12px_24px_rgba(15,23,42,0.08)]"
    >
      <div className="flex w-full items-center gap-4">
        <div className="relative shrink-0">
          <div className="absolute left-1 top-1 rounded-full bg-[#374151] px-2.5 py-[5px] text-[10px] font-bold leading-none text-white shadow-sm">
            {item.discount}
          </div>

          <div className="flex h-[112px] w-[112px] items-center justify-center rounded-[14px] bg-[#f8f8f8]">
            <img
              src={item.image}
              alt={item.name}
              className="max-h-[88px] max-w-[84px] object-contain transition duration-300 group-hover:scale-[1.03]"
            />
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <h4 className="line-clamp-2 text-[17px] font-semibold leading-[1.35] text-[#1e293b]">
            {item.name}
          </h4>

          <p className="mt-2 text-[13px] font-medium text-[#64748b]">
            Starting from
          </p>

          <p className="mt-1 text-[24px] font-extrabold leading-none text-[#374151]">
            {item.price}
          </p>
        </div>
      </div>
    </button>
  );
}

export default function TrustedBrandsSection() {
  const navigate = useNavigate();
  const [activeBrand, setActiveBrand] = useState("Siemens");

  const activeData = useMemo(() => {
    const raw = trustedBrandsData[activeBrand] || trustedBrandsData.Siemens;

    return {
      ...raw,
      products: (raw.cards || []).map(resolveCard).filter(Boolean),
    };
  }, [activeBrand]);

  const handleTrustedBrandRedirect = (item) => {
    const categorySlug = slugify(item.selectedCategory);
    const productSlug = slugify(item.product?.title || item.name);

    navigate(`/category/${categorySlug}/product/${productSlug}`, {
      state: {
        selectedCategory: item.selectedCategory,
        product: item.product,
        brand: item.brand,
        source: "trusted-brands",
      },
    });
  };

  const handleViewAllProducts = () => {
    navigate(`/brands?brand=${encodeURIComponent(activeData.slug)}`, {
      state: {
        brandName: activeBrand,
        source: "trusted-brands-view-all",
      },
    });
  };

  return (
    <section className="w-full bg-[#f5f7fb] py-10">
      <div className="w-full px-4 sm:px-6 lg:px-10">
        <h2 className="text-center text-[26px] font-bold tracking-[-0.02em] text-[#1e293b]">
          Shop by Trusted Brands
        </h2>

        <div className="mt-7 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex min-w-max items-center gap-3">
            {brandOrder.map((brand) => {
              const isActive = activeBrand === brand;

              return (
                <button
                  key={brand}
                  type="button"
                  onClick={() => setActiveBrand(brand)}
                  className={`whitespace-nowrap rounded-[10px] px-5 py-[9px] text-[13px] font-semibold transition duration-200 ${
                    isActive
                      ? "bg-[#111111] text-white shadow-[0_6px_14px_rgba(14,165,168,0.18)]"
                      : "border border-[#111111] bg-white text-[#111111] hover:bg-[#fafafa]"
                  }`}
                >
                  {brand}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 border-t border-[#e6ecf2] pt-7">
          <h3 className="text-center text-[20px] font-bold text-[#1e293b]">
            {activeData.featuredTitle}
          </h3>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {activeData.products.map((item) => (
              <ProductCard
                key={`${item.name}-${item.brand?.name}`}
                item={item}
                onClick={handleTrustedBrandRedirect}
              />
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={handleViewAllProducts}
              className="inline-flex h-[46px] min-w-[190px] items-center justify-center rounded-[999px] bg-[#111111] px-7 text-[15px] font-semibold text-white transition hover:bg-[#000000]"
            >
              View All Products
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

