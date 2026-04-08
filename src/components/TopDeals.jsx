import { useMemo, useRef, useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Tag } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { categoryProducts, topDealsConfig } from "../data/storeData";
import { slugify } from "../data/appCore";
export default function TopDeals() {
  const navigate = useNavigate();
  const sliderRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const topDeals = useMemo(
    () =>
      topDealsConfig
        .map((item) => ({
          ...item,
          product: categoryProducts[item.selectedCategory]?.[item.productIndex],
          brand:
            categoryProducts[item.selectedCategory]?.[item.productIndex]?.brands?.[
              item.brandIndex
            ],
        }))
        .filter((item) => item.product && item.brand),
    []
  );

  const updateScrollState = useCallback(() => {
    const el = sliderRef.current;
    if (!el) return;

    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = sliderRef.current;
    if (!el) return;

    updateScrollState();
    el.addEventListener("scroll", updateScrollState);
    window.addEventListener("resize", updateScrollState);

    return () => {
      el.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState]);

  const scrollByCards = (direction) => {
    const el = sliderRef.current;
    if (!el) return;

    const amount = 260 * 2;
    el.scrollBy({
      left: direction === "right" ? amount : -amount,
      behavior: "smooth",
    });
  };

  const handleRedirect = (deal) => {
    const categorySlug = slugify(deal.selectedCategory);
    const productSlug = slugify(deal.product?.title || deal.label);

    navigate(`/category/${categorySlug}/product/${productSlug}`, {
      state: {
        selectedCategory: deal.selectedCategory,
        product: deal.product,
        brand: deal.brand,
      },
    });
  };

  return (
    <section className="w-full py-6">
      <div className="w-full px-3 sm:px-4 lg:px-4">
        <div className="mb-6">
          <h2 className="text-[24px] font-extrabold tracking-[-0.02em] text-[#222] md:text-[32px]">
            Top EZ Deals of the Day
          </h2>
          <div className="mt-3 h-[4px] w-[88px] rounded-full bg-[#111111]" />
        </div>

        <div className="relative">
          <div
            ref={sliderRef}
            className="overflow-x-auto overflow-y-hidden scroll-smooth"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              WebkitOverflowScrolling: "touch",
            }}
          >
            <div className="flex gap-4 pr-4">
              {topDeals.map((deal, index) => (
                <div
                  key={`${deal.label}-${index}`}
                  onClick={() => handleRedirect(deal)}
                  className="w-[240px] min-w-[240px] flex-shrink-0 cursor-pointer"
                >
                  <div className="group rounded-[12px] border border-[#d8e1ea] bg-white p-5 transition hover:border-[#111111] hover:shadow-md">
                    <div className="relative flex h-[180px] items-center justify-center">
                      <div className="absolute right-0 top-0 inline-flex items-center gap-1 rounded-lg bg-[#374151] px-3 py-1 text-[12px] font-bold text-white shadow">
                        <Tag size={13} />
                        {deal.badge}
                      </div>

                      <img
                        src={deal.brand?.image || ""}
                        alt={deal.label}
                        className="max-h-[160px] w-auto object-contain transition duration-200 group-hover:scale-[1.03]"
                      />
                    </div>

                    <h3 className="mt-4 min-h-[32px] text-center text-[15px] font-semibold leading-[1.0] text-[#333]">
                      {deal.label}
                    </h3>

                    <div className="mt-2 flex items-center justify-center">
                      <img
                        src={deal.brand?.logo || ""}
                        alt={deal.brand?.name || ""}
                        className="h-[22px] object-contain"
                      />
                    </div>

                    <p className="mt-3 text-center text-[15px] font-bold text-[#111111]">
                      {deal.price}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {canScrollLeft && (
            <button
              type="button"
              onClick={() => scrollByCards("left")}
              className="absolute left-1 top-1/2 z-20 flex h-[46px] w-[46px] -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#4b5563] shadow-lg transition hover:bg-white hover:text-black"
            >
              <ChevronLeft size={22} />
            </button>
          )}

          {canScrollRight && (
            <button
              type="button"
              onClick={() => scrollByCards("right")}
              className="absolute right-1 top-1/2 z-20 flex h-[46px] w-[46px] -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#4b5563] shadow-lg transition hover:bg-white hover:text-black"
            >
              <ChevronRight size={22} />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

